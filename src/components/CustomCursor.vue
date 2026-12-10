<template>
  <div
    v-if="enabled"
    class="pointer-events-none fixed top-0 left-0 z-[9999] hidden lg:block"
    aria-hidden="true"
  >
    <!-- Outer trailing bubble circle -->
    <div
      ref="bubbleRef"
      :class="[
        'fixed top-0 left-0 rounded-full flex items-center justify-center transition-[width,height,margin,background-color,border-color,opacity] duration-300 ease-out will-change-transform',
        !visible ? 'opacity-0' : 'opacity-100',
        cursorMode === 'view'
          ? '-ml-8 -mt-8 w-16 h-16 bg-[#20201D]/90 border border-[#F9E6B3]/70 text-[#F6F2EA] shadow-xl'
          : cursorMode === 'pointer'
            ? '-ml-6 -mt-6 w-12 h-12 bg-[#F9E6B3]/35 border border-[#9C7A4C]'
            : '-ml-4 -mt-4 w-8 h-8 bg-[#F9E6B3]/25 border border-[#9C7A4C]/70'
      ]"
    >
      <span
        v-if="cursorMode === 'view'"
        class="text-[9px] font-semibold uppercase tracking-[0.2em]"
      >
        VIEW
      </span>
    </div>

    <!-- Inner precision dot -->
    <div
      ref="dotRef"
      :class="[
        'fixed top-0 left-0 -ml-1 -mt-1 w-2 h-2 rounded-full bg-[#20201D] dark:bg-[#F9E6B3] transition-opacity duration-200 will-change-transform',
        visible && cursorMode !== 'view' ? 'opacity-100' : 'opacity-0'
      ]"
    ></div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, nextTick } from 'vue'
import gsap from 'gsap'

const enabled = ref(false)
const visible = ref(false)
const cursorMode = ref('default')

const bubbleRef = ref(null)
const dotRef = ref(null)

let moveBubbleX = null
let moveBubbleY = null
let moveDotX = null
let moveDotY = null

const onMouseMove = (e) => {
  if (!visible.value) visible.value = true
  if (moveBubbleX) moveBubbleX(e.clientX)
  if (moveBubbleY) moveBubbleY(e.clientY)
  if (moveDotX) moveDotX(e.clientX)
  if (moveDotY) moveDotY(e.clientY)
}

const onMouseOver = (e) => {
  const target = e.target
  if (!target || typeof target.closest !== 'function') {
    cursorMode.value = 'default'
    return
  }
  if (target.closest('.sa-portfolio-card, [data-cursor="view"]')) {
    cursorMode.value = 'view'
  } else if (target.closest('a, button, input, select, textarea, [role="button"]')) {
    cursorMode.value = 'pointer'
  } else {
    cursorMode.value = 'default'
  }
}

const onMouseDown = () => {
  if (bubbleRef.value) {
    gsap.to(bubbleRef.value, { scale: 0.85, duration: 0.15, ease: 'power2.out' })
  }
}

const onMouseUp = () => {
  if (bubbleRef.value) {
    gsap.to(bubbleRef.value, { scale: 1, duration: 0.25, ease: 'power3.out' })
  }
}

const onMouseLeave = () => {
  visible.value = false
}

onMounted(async () => {
  if (typeof window === 'undefined') return
  const isFinePointer = window.matchMedia('(pointer: fine)').matches
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (!isFinePointer || prefersReduced) return

  enabled.value = true
  await nextTick()

  if (!bubbleRef.value || !dotRef.value) return

  moveBubbleX = gsap.quickTo(bubbleRef.value, 'x', { duration: 0.32, ease: 'power3.out' })
  moveBubbleY = gsap.quickTo(bubbleRef.value, 'y', { duration: 0.32, ease: 'power3.out' })
  moveDotX = gsap.quickTo(dotRef.value, 'x', { duration: 0.08, ease: 'power2.out' })
  moveDotY = gsap.quickTo(dotRef.value, 'y', { duration: 0.08, ease: 'power2.out' })

  window.addEventListener('mousemove', onMouseMove, { passive: true })
  document.addEventListener('mouseover', onMouseOver, { passive: true })
  window.addEventListener('mousedown', onMouseDown, { passive: true })
  window.addEventListener('mouseup', onMouseUp, { passive: true })
  document.addEventListener('mouseleave', onMouseLeave)
})

onUnmounted(() => {
  if (typeof window === 'undefined') return
  window.removeEventListener('mousemove', onMouseMove)
  document.removeEventListener('mouseover', onMouseOver)
  window.removeEventListener('mousedown', onMouseDown)
  window.removeEventListener('mouseup', onMouseUp)
  document.removeEventListener('mouseleave', onMouseLeave)
})
</script>
