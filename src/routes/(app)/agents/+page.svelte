<script lang="ts">
	// TODO: Fetch available agents and recently used agents data
	// TODO: Implement "Create New Agent" functionality

	// Placeholder data for now
	const availableAgents = [
		{ id: 'browser', name: 'Browser Agent', description: 'Automate web tasks and browsing.' },
		{ id: 'research', name: 'Research Agent', description: 'Perform in-depth research on topics.' }
		// Add more agents here as they become available
	];

	const recentAgents = [
		{ id: 'abc', name: 'My Browser Task 1', type: 'Browser Agent', status: 'Completed', lastRun: '2 hours ago' },
		{ id: 'def', name: 'Topic Research Alpha', type: 'Research Agent', status: 'Running', lastRun: '10 minutes ago' }
	];

</script>

<div class="space-y-6">
	<h1 class="text-2xl font-semibold">Agents Overview</h1>

	<!-- Create New Agent Button -->
	<div>
		<!-- TODO: Implement dropdown for agent type selection -->
		<button class="btn bg-primary text-primary-content hover:bg-primary-focus">
			Create New Agent
		</button>
	</div>

	<!-- Available Agents -->
	<section>
		<h2 class="mb-3 text-lg font-medium">Available Agents</h2>
		<div class="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
			{#each availableAgents as agent}
				<div class="card border bg-base-100 shadow-sm">
					<div class="card-body">
						<h3 class="card-title">{agent.name}</h3>
						<p>{agent.description}</p>
						<div class="card-actions justify-end">
							<!-- TODO: Link to the specific agent's "Run Agent" tab -->
							<button class="btn btn-sm btn-outline">Use Agent</button>
						</div>
					</div>
				</div>
			{/each}
		</div>
	</section>

	<!-- Recent Agents -->
	<section>
		<h2 class="mb-3 text-lg font-medium">Recent Activity</h2>
		{#if recentAgents.length > 0}
			<div class="overflow-x-auto rounded-lg border bg-base-100">
				<table class="table w-full">
					<thead>
						<tr>
							<th>Name</th>
							<th>Type</th>
							<th>Status</th>
							<th>Last Run</th>
							<th>Actions</th>
						</tr>
					</thead>
					<tbody>
						{#each recentAgents as agent}
							<tr>
								<td>{agent.name}</td>
								<td>{agent.type}</td>
								<td>
									<!-- TODO: Add proper status indicators (e.g., badges) -->
									{agent.status}
								</td>
								<td>{agent.lastRun}</td>
								<td>
									<!-- TODO: Add actions like view, rerun, delete -->
									<button class="btn btn-ghost btn-xs">Details</button>
								</td>
							</tr>
						{/each}
					</tbody>
				</table>
			</div>
		{:else}
			<p class="text-sm text-base-content/70">No recent agent activity.</p>
		{/if}
	</section>

</div>