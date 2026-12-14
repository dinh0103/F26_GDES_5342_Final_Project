<script setup>
import { ref } from 'vue'
import WindowFrame from '@/components/WindowFrame.vue'

const memory = ref('')
const posted = ref(false)

function post() {
  posted.value = true
  memory.value = ''
}
</script>

<template>
  <WindowFrame title="your_memories.txt">
    <h3>Your Memories</h3>
    <p>
      What video or game scared you as a kid? Where did you watch it, and who were you
      with? Type it below.
    </p>

    <textarea
        v-model="memory"
        rows="5"
        placeholder="I remember..."
        @input="posted = false"
    ></textarea>

    <div class="row">
      <button @click="post">post memory</button>
      <span class="note">just for fun, nothing is saved or sent</span>
    </div>

    <p v-if="posted" class="thanks">Thanks for sharing. 67</p>
  </WindowFrame>
</template>

<style scoped>
textarea {
  width: 100%;
  padding: 0.5rem;
  font-family: var(--font-body);
  font-size: 1rem;
  color: var(--ink);
  background: #fffaf0;
  border: 2px solid var(--ink);
  resize: vertical;
}

.row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1rem;
  margin-top: 0.75rem;
}

button {
  font-family: var(--font-pixel);
  font-size: 1.2rem;
  padding: 0.1rem 0.8rem;
  background: var(--cream);
  color: var(--ink);
  border: 2px solid var(--ink);
  box-shadow: 3px 3px 0 var(--ink);
  cursor: pointer;
}
button:hover {
  background: var(--pink);
}
button:active {
  box-shadow: none;
  transform: translate(3px, 3px);
}

.note {
  font-size: 0.85rem;
}

.thanks {
  font-family: var(--font-pixel);
  font-size: 1.2rem;
  margin: 0.75rem 0 0;
}
</style>