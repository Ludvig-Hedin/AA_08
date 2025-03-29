<script lang="ts">
	import { page } from '$app/stores';
	import Tabs from '$lib/components/common/Tabs.svelte';
	import { getContext, setContext } from 'svelte';

	// TODO: Implement proper state management for active tab if needed beyond URL
	// TODO: Add icons to tabs later if desired

	let tabs = [
		{ id: 'overview', label: 'Overview', href: '/agents' }, // Default tab
		{ id: 'browser', label: 'Browser Agent', href: '/agents/browser' },
		{ id: 'research', label: 'Research Agent', href: '/agents/research' },
		{ id: 'search', label: 'Search', href: '/agents/search' },
		{ id: 'settings', label: 'Settings', href: '/agents/settings' }
	];

	// Determine active tab based on URL segment
	$: activeTabId = $page.url.pathname.split('/')[2] || 'overview'; // Default to 'overview' if no segment

</script>

<div class="flex h-full w-full flex-col">
	<div class="px-3 pt-3 md:px-4 md:pt-4">
		<Tabs {tabs} bind:activeTabId layout="horizontal" />
	</div>

	<div class="flex-1 overflow-y-auto p-3 md:p-4">
		<slot />
	</div>
</div>