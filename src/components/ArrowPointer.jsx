
import React, { useEffect, useRef } from 'react';
import './ArrowPointer.css';

const ArrowPointer = () => {
    const curzrRef = useRef(null);
    const requestRef = useRef(null);
    const stateRef = useRef({
        position: {
            distanceX: 0,
            distanceY: 0,
            distance: 0,
            pointerX: 0,
            pointerY: 0,
        },
        previousPointerX: 0,
        previousPointerY: 0,
        angle: 0,
        previousAngle: 0,
        angleDisplace: 0,
        degrees: 57.296,
        cursorSize: 0,
    });

    useEffect(() => {
        // Mobile check logic 
        if (/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)) {
            return;
        }

        const cursorElement = curzrRef.current;
        if (!cursorElement) return;

        // Initialize size from CSS
        // The original code uses getPropertyValue('--size').slice(0, -2) which assumes 'px' unit
        const sizeStr = getComputedStyle(cursorElement).getPropertyValue('--size');
        const size = sizeStr ? Number(sizeStr.trim().replace('px', '')) : 20;
        stateRef.current.cursorSize = size || 20;

        cursorElement.removeAttribute("hidden");

        const rotate = (position) => {
            const state = stateRef.current;
            let unsortedAngle = Math.atan(Math.abs(position.distanceY) / Math.abs(position.distanceX)) * state.degrees;
            state.previousAngle = state.angle;

            if (position.distanceX <= 0 && position.distanceY >= 0) {
                state.angle = 90 - unsortedAngle + 0;
            } else if (position.distanceX < 0 && position.distanceY < 0) {
                state.angle = unsortedAngle + 90;
            } else if (position.distanceX >= 0 && position.distanceY <= 0) {
                state.angle = 90 - unsortedAngle + 180;
            } else if (position.distanceX > 0 && position.distanceY > 0) {
                state.angle = unsortedAngle + 270;
            }

            if (isNaN(state.angle)) {
                state.angle = state.previousAngle;
            } else {
                if (state.angle - state.previousAngle <= -270) {
                    state.angleDisplace += 360 + state.angle - state.previousAngle;
                } else if (state.angle - state.previousAngle >= 270) {
                    state.angleDisplace += state.angle - state.previousAngle - 360;
                } else {
                    state.angleDisplace += state.angle - state.previousAngle;
                }
            }

            cursorElement.style.transform += ` rotate(${state.angleDisplace}deg)`;

            // Using setTimeout 0 to push to end of stack, mimicking Vue logic
            setTimeout(() => {
                let modAngle = state.angleDisplace >= 0 ? state.angleDisplace % 360 : 360 + state.angleDisplace % 360;
                const style = cursorElement.style;
                // Adjust anchor point based on angle
                if (modAngle >= 45 && modAngle < 135) {
                    style.left = `${ -state.cursorSize }px`;
                    style.top = `${ -state.cursorSize / 2 }px`;
                } else if (modAngle >= 135 && modAngle < 225) {
                    style.left = `${ -state.cursorSize / 2 }px`;
                    style.top = `${ -state.cursorSize }px`;
                } else if (modAngle >= 225 && modAngle < 315) {
                    style.left = '0px';
                    style.top = `${ -state.cursorSize / 2 }px`;
                } else {
                    style.left = `${ -state.cursorSize / 2 }px`;
                    style.top = '0px';
                }
            }, 0);
        };

        const move = (event, root) => {
            const state = stateRef.current;
            
            // Check if hovering over an element that requests hiding the custom cursor
            if (event.target.closest('[data-hide-cursor="true"]')) {
                cursorElement.setAttribute("hidden", "true");
            } else {
                cursorElement.removeAttribute("hidden");
            }
            
            state.previousPointerX = state.position.pointerX;
            state.previousPointerY = state.position.pointerY;
            state.position.pointerX = event.pageX + root.getBoundingClientRect().x;
            state.position.pointerY = event.pageY + root.getBoundingClientRect().y;
            state.position.distanceX = state.previousPointerX - state.position.pointerX;
            state.position.distanceY = state.previousPointerY - state.position.pointerY;
            state.distance = Math.sqrt(state.position.distanceY ** 2 + state.position.distanceX ** 2);

            cursorElement.style.transform = `translate3d(${state.position.pointerX}px, ${state.position.pointerY}px, 0)`;

            if (state.distance > 1) {
                rotate(state.position);
            } else {
                cursorElement.style.transform += ` rotate(${state.angleDisplace}deg)`;
            }
        };

        const onMouseMove = (event) => {
            // Using requestAnimationFrame for smoother performance could be better, 
            // but sticking to original logic logic: direct event listener
            // logic is fast enough usually.
            move(event, document.body);
        };

        document.body.addEventListener('mousemove', onMouseMove);

        return () => {
            document.body.removeEventListener('mousemove', onMouseMove);
        };
    }, []);

    // Don't render on mobile initial check to avoid flash, although useEffect also checks.
    if (typeof navigator !== 'undefined' && /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)) {
        return null;
    }

    return (
        <div ref={curzrRef} className="curzr" hidden>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
                <path className="inner" d="M25,30a5.82,5.82,0,0,1-1.09-.17l-.2-.07-7.36-3.48a.72.72,0,0,0-.35-.08.78.78,0,0,0-.33.07L8.24,29.54a.66.66,0,0,1-.2.06,5.17,5.17,0,0,1-1,.15,3.6,3.6,0,0,1-3.29-5L12.68,4.2a3.59,3.59,0,0,1,6.58,0l9,20.74A3.6,3.6,0,0,1,25,30Z" />
                <path className="outer" d="M16,3A2.59,2.59,0,0,1,18.34,4.6l9,20.74A2.59,2.59,0,0,1,25,29a5.42,5.42,0,0,1-.86-.15l-7.37-3.48a1.84,1.84,0,0,0-.77-.17,1.69,1.69,0,0,0-.73.16l-7.4,3.31a5.89,5.89,0,0,1-.79.12,2.59,2.59,0,0,1-2.37-3.62L13.6,4.6A2.58,2.58,0,0,1,16,3m0-2h0A4.58,4.58,0,0,0,11.76,3.8L2.84,24.33A4.58,4.58,0,0,0,7,30.75a6.08,6.08,0,0,0,1.21-.17,1.87,1.87,0,0,0,.4-.13L16,27.18l7.29,3.44a1.64,1.64,0,0,0,.39.14A6.37,6.37,0,0,0,25,31a4.59,4.59,0,0,0,4.21-6.41l-9-20.75A4.62,4.62,0,0,0,16,1Z" />
            </svg>
        </div>
    );
};

export default ArrowPointer;
