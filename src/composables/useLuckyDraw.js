import { ref, computed } from 'vue'

export function useLuckyDraw() {
  const rawInput = ref(`iPhone
掃地機器人
小米充電器
Apple Watch
MacBook Air
AirPods Pro
Switch
PS5
50吋電視`)
  
  const drawCount = ref(1)
  const result = ref([])
  const history = ref([])
  const isDrawing = ref(false)

  const items = computed(() =>
    rawInput.value
      .split('\n')
      .map(item => item.trim())
      .filter(item => item !== '')
  )

  const canDraw = computed(() => 
    items.value.length > 0 && 
    items.value.length >= drawCount.value && 
    !isDrawing.value
  )

  const performDraw = () => {
    const pool = [...items.value]
    const selected = []

    for (let i = 0; i < drawCount.value; i++) {
      const index = Math.floor(Math.random() * pool.length)
      selected.push(pool[index])
      pool.splice(index, 1)
    }

    return selected
  }

  const startDraw = () => {
    if (!canDraw.value) return

    isDrawing.value = true
    result.value = []

    setTimeout(() => {
      const selected = performDraw()
      result.value = selected
      history.value.push([...selected])
      isDrawing.value = false
    }, 1000)
  }

  const drawAgain = () => startDraw()

  const reset = () => {
    rawInput.value = ''
    result.value = []
    history.value = []
    drawCount.value = 1
  }

  return {
    // 狀態
    rawInput,
    drawCount,
    result,
    history,
    isDrawing,
    // 計算屬性
    items,
    canDraw,
    // 方法
    startDraw,
    drawAgain,
    reset
  }
}
