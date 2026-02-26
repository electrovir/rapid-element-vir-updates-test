import {createArray} from '@augment-vir/common';
import {css, defineElement, html, type HtmlInterpolation} from 'element-vir';
import {VirUpdate} from './vir-update.element.js';

const updateCount = 2500;

export const VirApp = defineElement()({
    tagName: 'vir-app',
    styles: css`
        :host {
            padding: 16px;
            display: flex;
            flex-direction: column;
            gap: 32px;
            align-items: center;
        }

        .group {
            display: flex;
            flex-wrap: wrap;
            gap: 16px;
            justify-content: center;
        }
    `,
    render() {
        const updateTemplates = createArray(updateCount as number, (): HtmlInterpolation => {
            return html`
                <${VirUpdate.assign({
                    allowSkip: true,
                    showFps: false,
                })}></${VirUpdate}>
            `;
        });

        return html`
            <${VirUpdate.assign({
                allowSkip: false,
                showFps: true,
            })}></${VirUpdate}>
            <section class="group">${updateTemplates}</section>
        `;
    },
});
