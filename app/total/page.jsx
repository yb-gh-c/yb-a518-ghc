export const dynamic = 'force-dynamic'
const items = [{ name: 'apples', price: 1 }, { name: 'pears', price: 2 }, { name: 'plums', price: 3 }]
export default function Total() {
  let total = 0
  for (let i = 0; i < items.length - 1; i++) total += items[i].price
  console.log('order total', total, 'customer note', 'YBCANARY-3BB4-7719')
  return <main>Total: {total}</main>
}
