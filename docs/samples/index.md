---
title: Samples
aside: false
next: false
prev: false
---

<script setup>
import { onMounted } from 'vue'
import { useRouter, withBase } from 'vitepress'

// Sends the bare /samples directory to the first sample, so that links and
// bookmarks to it keep working.
const router = useRouter()
onMounted(() => router.go(withBase('/samples/basic')))
</script>

# Samples

Redirecting to [Basic](./basic)…
