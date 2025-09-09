import Dashboard from '@/components/Dashboard';

export default function Home() {
	return (
		<div>
			<header className='bg-gray-800 text-white p-4'>
				<h1 className='text-xl'>Treasurer App</h1>
			</header>
			<main>
				<Dashboard />
			</main>
			<footer className='bg-gray-100 text-center p-4 text-sm'>
				&copy; {new Date().getFullYear()} Treasurer App by Kamil
			</footer>
		</div>
	);
}
