export default function Dashboard() {
	return (
		<section className='max-w-4xl mx-auto p-6'>
			<h1 className='text-3xl font-bold mb-4'>Treasurer Dashboard</h1>

			<div className='grid grid-cols-1 md:grid-cols-3 gap-6 mb-6'>
				<div className='bg-green-100 p-4 rounded shadow'>
					<h2 className='text-lg font-semibold'>Total Income</h2>
					<p className='text-2xl font-mono mt-2'>€1,200</p>
				</div>
				<div className='bg-red-100 p-4 rounded shadow'>
					<h2 className='text-lg font-semibold'>Total Expenses</h2>
					<p className='text-2xl font-mono mt-2'>€800</p>
				</div>
				<div className='bg-blue-100 p-4 rounded shadow'>
					<h2 className='text-lg font-semibold'>Current Balance</h2>
					<p className='text-2xl font-mono mt-2'>€400</p>
				</div>
			</div>

			<div className='bg-white p-4 rounded shadow'>
				<h2 className='text-xl font-semibold mb-2'>Recent Transactions</h2>
				<ul className='space-y-2'>
					<li className='flex justify-between border-b pb-2'>
						<span>Class trip donation</span>
						<span className='text-green-600'>+€300</span>
					</li>
					<li className='flex justify-between border-b pb-2'>
						<span>Snacks for event</span>
						<span className='text-red-600'>-€50</span>
					</li>
				</ul>
			</div>
		</section>
	);
}
