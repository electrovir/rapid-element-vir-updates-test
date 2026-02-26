import {check} from '@augment-vir/assert';
import {randomInteger} from '@augment-vir/common';
import {css, defineElement, html} from 'element-vir';
import {viraFormCssVars, viraTheme} from 'vira';

export const VirUpdate = defineElement<{
    allowSkip: boolean;
    showFps: boolean;
}>()({
    tagName: 'vir-update',
    styles: css`
        :host {
            display: flex;
            flex-direction: column;
            gap: 2px;
            border: 1px solid
                ${viraTheme.colors['vira-grey-foreground-decoration'].foreground.value};
            padding: 16px;
            border-radius: ${viraFormCssVars['vira-form-radius'].value};
            font-size: 1.2em;
        }
    `,
    state() {
        return {
            count: 1,
            keepGoing: true,
            fps: 0,
            lastFpsTime: globalThis.performance.now(),
            currentFrameCount: 0,
        };
    },
    init({updateState, inputs, state}) {
        const skipMs = inputs.allowSkip
            ? randomInteger({
                  min: 0,
                  max: 1000,
              })
            : 0;

        updateState({
            keepGoing: true,
        });

        function animateCount() {
            globalThis.requestAnimationFrame((time) => {
                if (!state.keepGoing) {
                    return;
                }
                const diff = time - state.lastFpsTime;

                if (diff > skipMs) {
                    updateState({
                        count: state.count + 1,
                        currentFrameCount: state.currentFrameCount + 1,
                    });

                    if (inputs.allowSkip) {
                        updateState({
                            lastFpsTime: time,
                        });
                    }

                    if (!inputs.allowSkip && diff > 500) {
                        updateState({
                            fps: Math.round((state.currentFrameCount / (diff / 500)) * 2),
                            currentFrameCount: 0,
                            lastFpsTime: time,
                        });
                    }
                }

                animateCount();
            });
        }

        animateCount();
    },
    cleanup({updateState}) {
        updateState({
            keepGoing: false,
        });
    },
    render({inputs, state}) {
        const content = [
            `Count: ${String(state.count).padStart(6, ' ')}`,
            inputs.allowSkip || !inputs.showFps
                ? undefined
                : `FPS:   ${String(state.fps).padStart(6, ' ')}`,
        ]
            .filter(check.isTruthy)
            .join('\n');

        return html`
            <pre>${content}</pre>
        `;
    },
});
