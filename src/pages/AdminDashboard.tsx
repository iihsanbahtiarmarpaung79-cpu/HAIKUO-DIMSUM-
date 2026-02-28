import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Trash2, ShoppingBag } from 'lucide-react';

interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: string;
  image: string;
  popular: boolean;
}

interface MenuData {
  signature: MenuItem[];
  lobak: MenuItem[];
  puff: MenuItem[];
}

interface OrderItem {
  id: number;
  name: string;
  price: string;
  quantity: number;
  image: string;
}

interface Order {
  id: number;
  date: string;
  customerName: string;
  tableNumber: string;
  items: OrderItem[];
  total: number;
  status: string;
}

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [menuData, setMenuData] = useState<MenuData | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [activeTab, setActiveTab] = useState<'menu' | 'orders'>('menu');

  useEffect(() => {
    const isAdmin = localStorage.getItem('isAdmin');
    if (!isAdmin) {
      navigate('/admin/login');
      return;
    }

    const fetchData = async () => {
      try {
        const [menuRes, ordersRes] = await Promise.all([
          fetch('/api/menu'),
          fetch('/api/orders')
        ]);
        
        const menu = await menuRes.json();
        const ordersData = await ordersRes.json();
        
        setMenuData(menu);
        setOrders(ordersData);
        setLoading(false);
      } catch (err) {
        console.error(err);
        setLoading(false);
      }
    };

    fetchData();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('isAdmin');
    navigate('/admin/login');
  };

  const handleDeleteItem = async (category: keyof MenuData, id: number) => {
    if (!confirm('Are you sure you want to delete this item?')) return;
    
    try {
      const res = await fetch(`/api/menu/${category}/${id}`, {
        method: 'DELETE'
      });
      
      if (res.ok) {
        if (menuData) {
          const updatedCategory = menuData[category].filter(item => item.id !== id);
          setMenuData({ ...menuData, [category]: updatedCategory });
        }
        alert('Item deleted successfully');
      } else {
        alert('Failed to delete item');
      }
    } catch (e) {
      console.error(e);
      alert('Error deleting item');
    }
  };

  const handlePriceChange = (category: keyof MenuData, id: number, newPrice: string) => {
    if (!menuData) return;
    const updatedCategory = menuData[category].map(item => 
      item.id === id ? { ...item, price: newPrice } : item
    );
    setMenuData({ ...menuData, [category]: updatedCategory });
  };

  const handleSaveMenu = async () => {
    if (!menuData) return;
    setSaving(true);
    try {
      await fetch('/api/menu', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(menuData)
      });
      alert('Menu updated successfully!');
    } catch (e) {
      console.error(e);
      alert('Failed to update menu');
    } finally {
      setSaving(false);
    }
  };

  const [newItem, setNewItem] = useState({
    name: '',
    description: '',
    price: '',
    category: 'signature' as keyof MenuData,
    popular: false
  });
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const handleAddItem = async () => {
    if (!menuData || !newItem.name || !newItem.price) {
      alert('Please fill in at least the name and price.');
      return;
    }

    let imagePath = "https://picsum.photos/seed/food/800/600"; // Default placeholder

    if (selectedFile) {
      const formData = new FormData();
      formData.append('image', selectedFile);

      try {
        const res = await fetch('/api/upload', {
          method: 'POST',
          body: formData,
        });
        if (res.ok) {
          const data = await res.json();
          imagePath = data.imagePath;
        } else {
          alert('Failed to upload image, using placeholder.');
        }
      } catch (e) {
        console.error(e);
        alert('Error uploading image.');
      }
    }

    // Calculate new ID
    const allItems = [...menuData.signature, ...menuData.lobak, ...menuData.puff];
    const maxId = allItems.reduce((max, item) => Math.max(max, item.id), 0);
    const newId = maxId + 1;

    const itemToAdd: MenuItem = {
      id: newId,
      name: newItem.name,
      description: newItem.description,
      price: newItem.price,
      image: imagePath,
      popular: newItem.popular
    };

    const updatedCategory = [...menuData[newItem.category], itemToAdd];
    setMenuData({
      ...menuData,
      [newItem.category]: updatedCategory
    });

    setNewItem({
      name: '',
      description: '',
      price: '',
      category: 'signature',
      popular: false
    });
    setSelectedFile(null);
    
    alert(`Item added! Don't forget to click "Save Menu Changes".`);
  };

  if (loading) return <div className="p-8 text-center">Loading...</div>;

  return (
    <div className="min-h-screen bg-stone-50 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-serif font-bold text-red-900">Admin Dashboard</h1>
          <div className="flex gap-4">
            <button
              onClick={() => navigate('/')}
              className="px-4 py-2 bg-white text-gray-700 rounded-lg hover:bg-gray-50 transition-colors border border-gray-200"
            >
              Back to Website
            </button>
            <button
              onClick={handleLogout}
              className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
            >
              Logout
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-8">
          <button
            onClick={() => setActiveTab('menu')}
            className={`px-6 py-3 rounded-xl font-bold transition-colors ${
              activeTab === 'menu' 
                ? 'bg-red-900 text-white shadow-lg' 
                : 'bg-white text-gray-600 hover:bg-gray-50'
            }`}
          >
            Manage Menu
          </button>
          <button
            onClick={() => setActiveTab('orders')}
            className={`px-6 py-3 rounded-xl font-bold transition-colors flex items-center gap-2 ${
              activeTab === 'orders' 
                ? 'bg-red-900 text-white shadow-lg' 
                : 'bg-white text-gray-600 hover:bg-gray-50'
            }`}
          >
            <ShoppingBag className="w-5 h-5" />
            Incoming Orders
            {orders.length > 0 && (
              <span className="bg-amber-400 text-red-900 text-xs px-2 py-0.5 rounded-full">
                {orders.length}
              </span>
            )}
          </button>
        </div>

        {activeTab === 'orders' ? (
          <div className="space-y-6">
            {orders.length === 0 ? (
              <div className="bg-white p-12 rounded-xl text-center text-gray-500">
                No orders yet.
              </div>
            ) : (
              orders.map((order) => (
                <div key={order.id} className="bg-white p-6 rounded-xl shadow-sm border border-stone-100">
                  <div className="flex justify-between items-start mb-4 border-b border-gray-100 pb-4">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">Table {order.tableNumber}</h3>
                      <p className="text-gray-600">Customer: {order.customerName}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-500">{new Date(order.date).toLocaleString()}</p>
                      <span className="inline-block mt-1 px-3 py-1 bg-amber-100 text-amber-800 rounded-full text-xs font-bold uppercase">
                        {order.status}
                      </span>
                    </div>
                  </div>
                  <div className="space-y-3 mb-4">
                    {order.items.map((item, idx) => (
                      <div key={idx} className="flex justify-between items-center text-sm">
                        <div className="flex items-center gap-3">
                          <span className="font-bold text-gray-900">{item.quantity}x</span>
                          <span className="text-gray-700">{item.name}</span>
                        </div>
                        <span className="text-gray-500">{item.price}</span>
                      </div>
                    ))}
                  </div>
                  <div className="flex justify-between items-center pt-4 border-t border-gray-100">
                    <span className="font-bold text-gray-900">Total</span>
                    <span className="text-xl font-bold text-red-900">
                      {order.total.toLocaleString('id-ID')}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Actions Column */}
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-xl shadow-sm border border-stone-100">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Actions</h2>
                <button
                  onClick={handleSaveMenu}
                  disabled={saving}
                  className="w-full bg-red-900 text-white font-bold py-3 rounded-xl hover:bg-red-800 transition-colors shadow-sm mb-4 disabled:opacity-50"
                >
                  {saving ? 'Saving...' : 'Save Menu Changes'}
                </button>
              </div>

              {/* Add New Item Form */}
              <div className="bg-white p-6 rounded-xl shadow-sm border border-stone-100">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Add New Item</h2>
                <div className="space-y-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                    <input
                      type="text"
                      value={newItem.name}
                      onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-red-900 focus:border-transparent"
                      placeholder="e.g. Dimsum Ayam"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                    <textarea
                      value={newItem.description}
                      onChange={(e) => setNewItem({ ...newItem, description: e.target.value })}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-red-900 focus:border-transparent"
                      placeholder="Description..."
                      rows={3}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Price</label>
                    <input
                      type="text"
                      value={newItem.price}
                      onChange={(e) => setNewItem({ ...newItem, price: e.target.value })}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-red-900 focus:border-transparent"
                      placeholder="e.g. 25k"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Image</label>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => setSelectedFile(e.target.files ? e.target.files[0] : null)}
                      className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-red-50 file:text-red-700 hover:file:bg-red-100"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                    <select
                      value={newItem.category}
                      onChange={(e) => setNewItem({ ...newItem, category: e.target.value as keyof MenuData })}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-red-900 focus:border-transparent"
                    >
                      <option value="signature">Signature</option>
                      <option value="lobak">Lobak</option>
                      <option value="puff">Puff</option>
                    </select>
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      id="popular"
                      checked={newItem.popular}
                      onChange={(e) => setNewItem({ ...newItem, popular: e.target.checked })}
                      className="rounded text-red-900 focus:ring-red-900"
                    />
                    <label htmlFor="popular" className="text-sm text-gray-700">Mark as Popular</label>
                  </div>
                  <button
                    onClick={handleAddItem}
                    className="w-full bg-stone-800 text-white font-bold py-3 rounded-xl hover:bg-stone-700 transition-colors shadow-sm mt-2"
                  >
                    Add Item
                  </button>
                </div>
              </div>
            </div>

            {/* Menu Editor Column */}
            <div className="lg:col-span-2 space-y-8">
              {menuData && (Object.keys(menuData) as Array<keyof MenuData>).map((category) => (
                <div key={category} className="bg-white p-6 rounded-xl shadow-sm border border-stone-100">
                  <h2 className="text-xl font-bold text-gray-900 mb-4 capitalize">{category} Menu</h2>
                  <div className="space-y-4">
                    {menuData[category].map((item) => (
                      <div key={item.id} className="flex items-center gap-4 p-3 border border-gray-100 rounded-lg">
                        <img src={item.image} alt={item.name} className="w-12 h-12 rounded-md object-cover" />
                        <div className="flex-1">
                          <h3 className="font-bold text-gray-800">{item.name}</h3>
                          <p className="text-xs text-gray-500 truncate">{item.description}</p>
                        </div>
                        <div className="w-24">
                          <label className="text-xs text-gray-500 block mb-1">Price</label>
                          <input
                            type="text"
                            value={item.price}
                            onChange={(e) => handlePriceChange(category as keyof MenuData, item.id, e.target.value)}
                            className="w-full border border-gray-300 rounded px-2 py-1 text-sm"
                          />
                        </div>
                        <button
                          onClick={() => handleDeleteItem(category as keyof MenuData, item.id)}
                          className="p-2 text-gray-400 hover:text-red-600 transition-colors"
                          title="Delete Item"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
