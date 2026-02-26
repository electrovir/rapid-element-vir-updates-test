# rapid-element-vir-updates-test

A test to see whether or not element-vir (and lit) can handle updates on every frame.

Status: ✅

-   Framerate was maintained with up to 2500 elements, all updating themselves on 0-1000ms intervals (using `requestAnimationFrame`).
-   Framerate was maintained with up to 700 elements, all updating themselves on _every_ frame (using `requestAnimationFrame`).
