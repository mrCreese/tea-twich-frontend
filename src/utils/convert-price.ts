export function convertPrice(price: number) {
	return price.toLocaleString('it-IT', {
		style: 'currency',
		currency: 'EUR'
	});
}
