const API_URL = 'https://fakestoreapi.com/products';

export async function getElements() {
    const res = await fetch(API_URL);

    if(!res.ok) throw new Error('Failed getting the products')

    const data = await res.json();
    return data;
}
