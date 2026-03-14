<script lang="ts">
	import { redirect } from '@sveltejs/kit';
	// Auto redirect to admin
	throw redirect(307, '/admin');
</script>
