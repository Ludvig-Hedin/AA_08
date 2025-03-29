<script lang="ts">
	import { createEventDispatcher } from 'svelte';
	import type { ComponentProps } from 'svelte';

	type Tab = {
		id: string;
		label: string;
		href?: string; // Optional href for navigation
		disabled?: boolean;
	};

	export let tabs: Tab[] = [];
	export let activeTabId: string = tabs[0]?.id ?? '';
	export let layout: 'horizontal' | 'vertical' = 'horizontal';
	export let fullWidth: boolean = layout === 'horizontal'; // Default to full width for horizontal layout

	const dispatch = createEventDispatcher<{ change: string }>();

	function handleTabClick(tabId: string, href?: string) {
		if (tabs.find(t => t.id === tabId)?.disabled) return;

		if (!href) { // Only dispatch change event if not navigating
			activeTabId = tabId;
			dispatch('change', tabId);
		}
		// Navigation will be handled by the anchor tag if href is present
	}

	$: activeClasses = 'tab-active font-semibold'; // Basic active styling
	$: containerClasses = layout === 'horizontal' ? 'tabs tabs-bordered' : 'menu menu-vertical';
	$: tabItemClasses = layout === 'horizontal' ? 'tab' : '';
	$: listItemClasses = layout === 'vertical' ? 'mb-1' : '';

</script>

<div class="{containerClasses} {fullWidth && layout === 'horizontal' ? 'w-full' : ''}">
	{#each tabs as tab}
		{#if layout === 'horizontal'}
			<a
				href={tab.href ?? '#'}
				class="{tabItemClasses} {activeTabId === tab.id ? activeClasses : ''} {tab.disabled ? 'tab-disabled cursor-not-allowed opacity-50' : ''}"
				class:px-4={true}
				class:py-2={true}
				on:click|preventDefault={() => handleTabClick(tab.id, tab.href)}
				aria-current={activeTabId === tab.id ? 'page' : undefined}
			>
				{tab.label}
			</a>
		{:else} <!-- Vertical Layout -->
			<li class="{listItemClasses}">
				<a
					href={tab.href ?? '#'}
					class="{activeTabId === tab.id ? 'active' : ''} {tab.disabled ? 'disabled cursor-not-allowed opacity-50' : ''}"
					on:click|preventDefault={() => handleTabClick(tab.id, tab.href)}
					aria-current={activeTabId === tab.id ? 'page' : undefined}
				>
					{tab.label}
				</a>
			</li>
		{/if}
	{/each}
</div>