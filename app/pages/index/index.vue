<template>
  <!-- Gives `/` a navbar, so mobile gets the sidebar toggle. -->
  <UDashboardPanel>
    <template #header>
      <UDashboardNavbar title="Experiences" />
    </template>
    <template #body>
      <p class="text-muted">Pick a UX comparison from the sidebar.</p>
    </template>
  </UDashboardPanel>
</template>
