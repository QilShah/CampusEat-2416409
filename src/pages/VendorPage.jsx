import { Link, useParams } from 'react-router'
import { useVendor } from '../hooks/useVendor.js'
import MenuList from '../components/MenuList.jsx'
import { Loading, ErrorMessage } from '../components/Status.jsx'
import { useEffect } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage.js'

function VendorPage() {
 const { id } = useParams()
 const { vendor, menu, loading, error } = useVendor(id)
 const [, setRecent] = useLocalStorage('campuseats-recent', [])

useEffect(() => {
  if (!vendor) return
  setRecent((prev) => {
    const filtered = prev.filter((v) => v.id !== vendor.id)
    return [{ id: vendor.id, name: vendor.name, location: vendor.location }, ...filtered].slice(0, 4)
  })
}, [vendor, setRecent])

 if (loading) return <Loading />
 if (error) return <ErrorMessage message={error} onRetry={() =>
window.location.reload()} />
 if (!vendor) return <p>Vendor not found. <Link to="/">Back to vendors</Link></p>
 // Each cart line must know its vendor, so orders can be split per vendor.
const items = menu.map((item) => ({
  ...item,
  vendorId: vendor.id,
  vendorName: vendor.name,
  vendorOwnerUid: vendor.ownerUid ?? null,
}))

 return (
 <section>
 <p><Link to="/">← All vendors</Link></p>
 <h2 className="section-title">{vendor.name}</h2>
 <p className="muted">{vendor.location} · {vendor.openHours}</p>
 <MenuList items={items} />
 </section>
 )
}
export default VendorPage