import { useState } from "react";

function App() {
	const [amount, setAmount] = useState(0);

	const onCreate = () => {
		parent.postMessage(
			{ pluginMessage: { type: "create-rectangles", count: amount } },
			"*",
		);
	};

	const onCancel = () => {
		parent.postMessage({ pluginMessage: { type: "cancel" } }, "*");
	};

	const onSelect = () => {
		parent.postMessage({ pluginMessage: { type: "select-nodes" } }, "*");
	};

	return (
		<div className="max-w-md mx-auto p-4">
			<div className="flex flex-col gap-4">
				<header>
					<h1 className="text-2xl font-bold">Rectangle Creator</h1>
				</header>

				<div className="flex flex-col gap-2">
					<label htmlFor="input" className="text-sm font-medium">
						Amount
					</label>
					<input
						id="input"
						type="number"
						min={0}
						className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
						onChange={(e) => {
							setAmount(Number(e.target.value));
						}}
					/>
				</div>

				<footer className="flex gap-4">
					<button
						type="button"
						className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
						onClick={onCreate}
					>
						Create
					</button>
					<button
						type="button"
						className="px-4 py-2 bg-amber-500 text-white rounded-md hover:bg-amber-600"
						onClick={onCancel}
					>
						Cancel
					</button>
					<button
						type="button"
						className="px-4 py-2 bg-green-500 text-white rounded-md hover:bg-green-600"
						onClick={onSelect}
					>
						Select
					</button>
				</footer>
			</div>
		</div>
	);
}

export default App;
