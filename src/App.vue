<template>
  <div data-sfc="App.vue">
    <div v-html="pageHtml"></div>

    <div class="toast-root">
      <div v-for="t in toasts" :key="t.id" class="toast" :class="t.type">{{ t.msg }}</div>
    </div>

    <div v-for="tip in nearTips" :key="tip.id" class="near-tip" :class="{ above: tip.above, fade: tip.fading }" :style="tip.style">{{ tip.msg }}</div>

    <div class="ai-widget" :class="aiWidgetClass()" :style="aiWidgetStyle()"
      onpointermove="moveAIDrag(event)" onpointerup="endAIDrag(event)" onpointercancel="endAIDrag(event)">
      <button class="ai-fab" :class="{ open: aiOpen }" @click="toggleAIPanel" onpointerdown="startAIDrag(event)" title="AI 健康助手">
        <span class="ai-fab-mark">AI</span>
        <span class="ai-fab-label">健康助手</span>
      </button>

      <transition name="ai-fade">
        <div v-if="aiOpen" class="ai-panel">
          <div class="ai-head" onpointerdown="startAIDrag(event)">
            <div>
              <strong>AI 健康助手</strong>
              <small>校园健康问答 · 仅供参考</small>
            </div>
            <button class="ai-close" @pointerdown.stop @click="closeAIPanel" title="关闭">×</button>
          </div>
          <div class="ai-messages">
            <div v-for="(m, i) in aiMessages" :key="i" class="ai-msg" :class="m.role">{{ m.text }}</div>
          </div>
          <div class="ai-quick">
            <button v-for="q in ['感冒发烧怎么办？', '总是熬夜怎么调整？', '考试焦虑怎么缓解？']" :key="q" @click="askQuick(q)">{{ q }}</button>
          </div>
          <div class="ai-input-row">
            <input v-model="aiInput" @keydown.enter="sendAIQuestion" placeholder="输入你的健康问题..." />
            <button @click="sendAIQuestion">发送</button>
          </div>
        </div>
      </transition>
    </div>
  </div>
</template>

<script>
export default {
  name: 'App',
  setup() {
    return { pageHtml, toasts, nearTips, aiOpen, aiInput, aiMessages, aiWidgetStyle, aiWidgetClass, toggleAIPanel, closeAIPanel, sendAIQuestion, askQuick, startAIDrag, moveAIDrag, endAIDrag }
  }
}
</script>
