<template>
  <div class="min-h-screen flex flex-col bg-surface-50">
    <AppNavbar />
    <main class="flex-1 pt-16">
      <div class="max-w-[1700px] mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <slot />
      </div>
    </main>
    <footer class="border-t border-surface-200 bg-white mt-auto">
      <div
        class="max-w-[1700px] mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between text-xs text-surface-400">
        <span>© {{ new Date().getFullYear() }} ERPPro. Made By Ayan Gupta.</span>
        <span class="font-mono">v1.0.0</span>
      </div>
    </footer>
  </div>
</template>
