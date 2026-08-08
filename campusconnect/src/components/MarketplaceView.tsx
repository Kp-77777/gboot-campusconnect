import React, { useState } from 'react';
import { MarketplaceItem } from '../types';
import { 
  ShoppingBag, Tag, Search, Plus, Bookmark, Mail, Check, AlertCircle, Sparkles 
} from 'lucide-react';

interface MarketplaceViewProps {
  items: MarketplaceItem[];
  setItems: React.Dispatch<React.SetStateAction<MarketplaceItem[]>>;
  searchQuery: string;
}

export const MarketplaceView: React.FC<MarketplaceViewProps> = ({
  items,
  setItems,
  searchQuery,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedItemModal, setSelectedItemModal] = useState<MarketplaceItem | null>(null);
  const [showListItemModal, setShowListItemModal] = useState<boolean>(false);
  const [contactSentToast, setContactSentToast] = useState<boolean>(false);

  // Form State
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState<number>(20);
  const [category, setCategory] = useState<MarketplaceItem['category']>('Textbooks');
  const [condition, setCondition] = useState<MarketplaceItem['condition']>('Like New');
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('');

  const categories = ['All', 'Textbooks', 'Electronics', 'Furniture', 'Clothing', 'Lost & Found'];

  const toggleSaveItem = (itemId: string, e?: React.MouseEvent) => {
    e?.stopPropagation();
    setItems((prev) =>
      prev.map((item) => {
        if (item.id === itemId) {
          return { ...item, isSaved: !item.isSaved };
        }
        return item;
      })
    );
  };

  const handleListItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;

    const newItem: MarketplaceItem = {
      id: `mkt-${Date.now()}`,
      title: title.trim(),
      price: category === 'Lost & Found' ? 0 : Number(price) || 0,
      category,
      condition,
      description: description.trim(),
      sellerName: 'Alex Rivera (You)',
      sellerAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
      sellerContact: 'a.rivera@campus.edu',
      postedDate: 'Just now',
      imageUrl:
        imageUrl.trim() ||
        'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&q=80&w=600',
      isSaved: false,
    };

    setItems((prev) => [newItem, ...prev]);
    setShowListItemModal(false);
    setTitle('');
    setPrice(20);
    setDescription('');
    setImageUrl('');
  };

  const handleSendContact = () => {
    setContactSentToast(true);
    setTimeout(() => {
      setContactSentToast(false);
      setSelectedItemModal(null);
    }, 2000);
  };

  const filteredItems = items.filter((item) => {
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesSearch =
      !searchQuery ||
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="bg-[#000a1e] text-white rounded-2xl p-6 shadow-campus flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border border-[#002147]">
        <div>
          <span className="bg-[#fcd400] text-[#000a1e] text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
            Campus Student Exchange
          </span>
          <h2 className="font-heading font-extrabold text-2xl text-white mt-1">
            Buy, Sell & Lost & Found
          </h2>
          <p className="text-xs text-gray-300 mt-1 max-w-lg">
            Save money on course textbooks, dorm essentials, calculators, and report lost items to campus security.
          </p>
        </div>

        <button
          onClick={() => setShowListItemModal(true)}
          className="bg-[#fcd400] text-[#000a1e] hover:bg-[#ffe16d] font-bold text-xs px-4 py-2.5 rounded-xl shadow-sm transition-transform active:scale-95 flex items-center gap-2 shrink-0"
        >
          <Plus className="w-4 h-4 stroke-[2.5]" />
          List an Item
        </button>
      </div>

      {/* Category Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
        <Tag className="w-4 h-4 text-[#74777f] shrink-0" />
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-colors ${
              selectedCategory === cat
                ? 'bg-[#000a1e] text-[#fcd400]'
                : 'bg-white text-[#44474e] hover:bg-[#eeeef0] border border-[#e2e2e5]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
        {filteredItems.length === 0 ? (
          <div className="col-span-full bg-white rounded-2xl p-10 text-center border border-[#e2e2e5]">
            <ShoppingBag className="w-10 h-10 text-gray-300 mx-auto mb-3" />
            <h3 className="font-heading font-bold text-lg text-[#000a1e]">No marketplace items found</h3>
            <p className="text-xs text-gray-500 mt-1">Try selecting another category or post a listing!</p>
          </div>
        ) : (
          filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedItemModal(item)}
              className="bg-white rounded-2xl border border-[#e2e2e5] shadow-campus hover:shadow-campus-lg transition-all duration-200 overflow-hidden cursor-pointer flex flex-col justify-between group"
            >
              <div>
                <div className="relative h-40 bg-gray-100 overflow-hidden">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-3 left-3 bg-[#000a1e]/90 text-[#fcd400] font-extrabold text-xs px-2.5 py-1 rounded-lg shadow-sm">
                    {item.category === 'Lost & Found' ? 'LOST ITEM' : `$${item.price}`}
                  </div>

                  <button
                    onClick={(e) => toggleSaveItem(item.id, e)}
                    className="absolute top-3 right-3 p-1.5 rounded-full bg-white/90 text-[#000a1e] shadow-sm hover:scale-110 transition-transform"
                  >
                    <Bookmark
                      className={`w-4 h-4 ${item.isSaved ? 'fill-[#000a1e]' : ''}`}
                    />
                  </button>
                </div>

                <div className="p-4 space-y-1.5">
                  <div className="flex items-center justify-between text-[10px] text-gray-500">
                    <span className="font-bold text-[#002147] uppercase">{item.category}</span>
                    <span>{item.condition}</span>
                  </div>
                  <h4 className="font-heading font-bold text-sm text-[#000a1e] line-clamp-1">
                    {item.title}
                  </h4>
                  <p className="text-xs text-gray-600 line-clamp-2 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>

              <div className="px-4 py-3 bg-[#f9f9fc] border-t border-[#eeeef0] flex items-center justify-between text-xs text-gray-600">
                <div className="flex items-center gap-2">
                  <img
                    src={item.sellerAvatar}
                    alt={item.sellerName}
                    className="w-5 h-5 rounded-full object-cover"
                  />
                  <span className="font-medium truncate max-w-[100px]">{item.sellerName}</span>
                </div>
                <span className="text-[10px] text-gray-400">{item.postedDate}</span>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Item Details Modal */}
      {selectedItemModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full overflow-hidden shadow-campus-lg border border-[#e2e2e5]">
            <div className="relative h-48 bg-gray-100">
              <img
                src={selectedItemModal.imageUrl}
                alt={selectedItemModal.title}
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setSelectedItemModal(null)}
                className="absolute top-3 right-3 bg-black/60 text-white rounded-full p-1.5 hover:bg-black"
              >
                ✕
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="bg-[#f0f4fa] text-[#002147] text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase">
                    {selectedItemModal.category} • {selectedItemModal.condition}
                  </span>
                  <h3 className="font-heading font-extrabold text-lg text-[#000a1e] mt-1">
                    {selectedItemModal.title}
                  </h3>
                </div>
                <div className="text-right">
                  <p className="font-heading font-extrabold text-xl text-[#002147]">
                    {selectedItemModal.category === 'Lost & Found'
                      ? 'FREE'
                      : `$${selectedItemModal.price}`}
                  </p>
                </div>
              </div>

              <p className="text-xs text-gray-700 leading-relaxed font-body">
                {selectedItemModal.description}
              </p>

              <div className="bg-[#f3f3f6] p-3 rounded-xl flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <img
                    src={selectedItemModal.sellerAvatar}
                    alt={selectedItemModal.sellerName}
                    className="w-8 h-8 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-bold text-[#000a1e]">{selectedItemModal.sellerName}</p>
                    <p className="text-[10px] text-gray-500">{selectedItemModal.sellerContact}</p>
                  </div>
                </div>
                <span className="text-[10px] text-gray-400">{selectedItemModal.postedDate}</span>
              </div>

              {contactSentToast ? (
                <div className="bg-emerald-600 text-white p-3 rounded-xl text-xs font-bold text-center flex items-center justify-center gap-2">
                  <Check className="w-4 h-4" /> Message sent to seller's campus email!
                </div>
              ) : (
                <button
                  onClick={handleSendContact}
                  className="w-full bg-[#000a1e] text-[#fcd400] hover:bg-[#002147] font-bold py-2.5 rounded-xl text-xs transition-colors flex items-center justify-center gap-2"
                >
                  <Mail className="w-4 h-4" /> Contact Student Seller
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* List an Item Modal */}
      {showListItemModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-campus-lg border border-[#e2e2e5]">
            <div className="flex items-center justify-between mb-4 border-b border-[#eeeef0] pb-3">
              <h3 className="font-heading font-extrabold text-lg text-[#000a1e]">
                List an Item on Campus Exchange
              </h3>
              <button
                onClick={() => setShowListItemModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleListItem} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-[#000a1e] mb-1">Title</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Physics 101 Hardcover Textbook"
                  className="w-full bg-[#f9f9fc] border border-[#c4c6cf] rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-[#002147]"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block font-bold text-[#000a1e] mb-1">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as any)}
                    className="w-full bg-[#f9f9fc] border border-[#c4c6cf] rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-[#002147]"
                  >
                    <option value="Textbooks">Textbooks</option>
                    <option value="Electronics">Electronics</option>
                    <option value="Furniture">Furniture</option>
                    <option value="Clothing">Clothing</option>
                    <option value="Lost & Found">Lost & Found</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-[#000a1e] mb-1">Price ($)</label>
                  <input
                    type="number"
                    disabled={category === 'Lost & Found'}
                    value={category === 'Lost & Found' ? 0 : price}
                    onChange={(e) => setPrice(Number(e.target.value))}
                    className="w-full bg-[#f9f9fc] border border-[#c4c6cf] rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-[#002147]"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-[#000a1e] mb-1">Condition</label>
                <select
                  value={condition}
                  onChange={(e) => setCondition(e.target.value as any)}
                  className="w-full bg-[#f9f9fc] border border-[#c4c6cf] rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-[#002147]"
                >
                  <option value="Brand New">Brand New</option>
                  <option value="Like New">Like New</option>
                  <option value="Good">Good</option>
                  <option value="Fair">Fair</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-[#000a1e] mb-1">Description</label>
                <textarea
                  required
                  rows={2}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Detail condition, pickup location, or return instructions..."
                  className="w-full bg-[#f9f9fc] border border-[#c4c6cf] rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-[#002147]"
                ></textarea>
              </div>

              <div>
                <label className="block font-bold text-[#000a1e] mb-1">Image URL (Optional)</label>
                <input
                  type="text"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  placeholder="https://..."
                  className="w-full bg-[#f9f9fc] border border-[#c4c6cf] rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-[#002147]"
                />
              </div>

              <div className="pt-3 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowListItemModal(false)}
                  className="px-4 py-2 text-gray-600 hover:text-[#000a1e]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-[#000a1e] text-[#fcd400] font-bold px-4 py-2 rounded-lg hover:bg-[#002147]"
                >
                  Publish Listing
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
