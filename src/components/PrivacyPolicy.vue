<template>
  <div class="privacy-page" role="main">
    <button class="back-link" type="button" @click="emit('close')">← Back to MASH</button>

    <h1>Privacy Policy</h1>
    <p class="updated">Last updated: April 2026</p>

    <h2>What we store</h2>
    <p>
      This site stores data exclusively in your browser's <strong>localStorage</strong>. Nothing is
      sent to a server. The two keys we write are:
    </p>
    <ul>
      <li><code>mash-cookie-accepted</code> — records that you dismissed this notice.</li>
      <li>
        <code>mash-game-history</code> — your past game results (player name, category outcomes,
        optional AI-generated story text, timestamp). Kept entirely on your device and never
        transmitted to us.
      </li>
    </ul>
    <p>
      We do <strong>not</strong> use cookies, analytics, tracking pixels, or any third-party
      scripts.
    </p>

    <h2>Optional on-device AI</h2>
    <p>
      If you use <strong>AI Suggest</strong> or <strong>Tell my story</strong>, a language model runs
      <strong>in your browser</strong> using WebGPU. Your prompts (for example your name and
      fortune text) are processed on your device; they are <strong>not</strong> sent to this
      site's servers.
    </p>
    <p>
      The first time you use these features, the browser may <strong>download model files</strong>
      from the model provider&rsquo;s infrastructure (for example MLC / Hugging Face CDNs). That
      works like loading any large asset: the provider may see standard technical data such as IP
      address for that request, the same way CloudFront does for this site.
    </p>

    <h2>CloudFront access logs</h2>
    <p>
      The site is served via Amazon CloudFront. Like any web server, CloudFront may generate
      standard access logs that include:
    </p>
    <ul>
      <li>IP address of the requester</li>
      <li>Date and time of the request</li>
      <li>URL path requested</li>
      <li>HTTP status code and bytes transferred</li>
      <li>User-agent string</li>
    </ul>
    <p>
      These logs do <strong>not</strong> include cookies or query-string parameters. No personal
      data is sold, rented, or shared with third parties.
    </p>

    <h2>Do Not Track</h2>
    <p>
      We respect the <strong>Do Not Track (DNT)</strong> browser signal. Because we have no
      client-side analytics at all, DNT has no practical effect here — we are not tracking you
      regardless.
    </p>

    <div :class="['dnt-banner', dntEnabled ? 'dnt-banner--active' : 'dnt-banner--inactive']">
      <template v-if="dntEnabled">
        ✓ <strong>Do Not Track is enabled</strong> in your browser.
      </template>
      <template v-else>
        ℹ Do Not Track is <strong>not enabled</strong> in your browser. You can turn it on in your
        browser privacy settings.
      </template>
    </div>

    <h2>Deleting your data</h2>
    <p>
      You can delete all locally stored data at any time from the
      <strong>History</strong> screen inside the game, or by clearing your browser's localStorage
      for this site.
    </p>

    <h2>Contact</h2>
    <p>
      Questions? Reach me out on my LinkedIn
      <a href="https://www.linkedin.com/in/danielluxembourger"
        >https://www.linkedin.com/in/danielluxembourger</a
      >.
    </p>
  </div>
</template>

<script setup lang="ts">
const emit = defineEmits<{ close: [] }>();

const useDNT = (): boolean =>
  navigator.doNotTrack === '1' ||
  // @ts-expect-error legacy IE/Edge
  window.doNotTrack === '1' ||
  // @ts-expect-error legacy Firefox
  navigator.msDoNotTrack === '1';

const dntEnabled = useDNT();
</script>

<style scoped>
.privacy-page {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
  max-width: 640px;
  margin: 0 auto;
  padding: clamp(20px, 5vw, 48px) clamp(12px, 4vw, 24px) clamp(40px, 8vw, 80px);
  color: #111;
  overflow-x: hidden;
}

.back-link {
  background: none;
  border: none;
  padding: 0;
  font-size: 0.85rem;
  color: #888;
  cursor: pointer;
  font-family: inherit;
  margin-bottom: 40px;
  display: inline-block;
  text-decoration: underline;
  text-underline-offset: 3px;
}

.back-link:hover {
  color: #111;
}

.back-link:focus-visible {
  outline: 2px solid #111;
  outline-offset: 3px;
  border-radius: 2px;
}

h1 {
  font-size: clamp(1.4rem, 6vw, 2rem);
  font-weight: 800;
  margin: 0 0 4px;
  overflow-wrap: break-word;
}

.updated {
  font-size: 0.82rem;
  color: #aaa;
  margin: 0 0 36px;
}

h2 {
  font-size: 1rem;
  font-weight: 700;
  margin: 32px 0 10px;
}

p,
li {
  font-size: 0.9rem;
  line-height: 1.7;
  color: #444;
}

ul {
  padding-left: 20px;
  margin: 8px 0;
}

li {
  margin-bottom: 4px;
}

code {
  font-size: 0.82rem;
  background: #f2f2f2;
  padding: 1px 5px;
  border-radius: 4px;
  font-family: ui-monospace, 'Cascadia Code', monospace;
}

a {
  color: #111;
  overflow-wrap: break-word;
  word-break: break-all;
}

.dnt-banner {
  margin-top: 12px;
  padding: 12px 16px;
  border-radius: 8px;
  font-size: 0.85rem;
  line-height: 1.5;
}

.dnt-banner--active {
  background: #f0faf0;
  color: #1a7a1a;
  border: 1px solid #c3e6c3;
}

.dnt-banner--inactive {
  background: #fafafa;
  color: #555;
  border: 1px solid #e0e0e0;
}
</style>
