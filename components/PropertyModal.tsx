"use client";

export default function PropertyModal({
  isOpen,
  onClose,
  form,
  setForm,
  onSubmit,
  editMode,
}: any) {
  if (!isOpen) return null;

  const inputClass = "w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent";

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white w-full max-w-2xl p-8 rounded-2xl shadow-xl max-h-[90vh] overflow-y-auto">
        <h2 className="text-2xl font-bold mb-6">
          {editMode ? "✏️ Update Property" : "➕ Create Property"}
        </h2>

        <div className="space-y-4">
   
          <div>
            <label className="block text-sm font-medium mb-2">Title *</label>
            <input 
              type="text"
              className={inputClass}
              placeholder="Property title (min 3 characters)"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Description *</label>
            <textarea
              className={inputClass}
              placeholder="Property description (min 10 characters)"
              rows={3}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
            />
          </div>

         
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">City *</label>
              <input 
                type="text"
                className={inputClass}
                placeholder="City"
                value={form.city}
                onChange={(e) => setForm({ ...form, city: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Location *</label>
              <input 
                type="text"
                className={inputClass}
                placeholder="Street address"
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
              />
            </div>
          </div>

  
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Price *</label>
              <input 
                type="number"
                className={inputClass}
                placeholder="Price (PKR)"
                value={form.price}
                onChange={(e) => setForm({ ...form, price: parseInt(e.target.value) || 0 })}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Bedrooms *</label>
              <input 
                type="number"
                className={inputClass}
                placeholder="Number of bedrooms"
                value={form.bedrooms}
                onChange={(e) => setForm({ ...form, bedrooms: parseInt(e.target.value) || 0 })}
              />
            </div>
          </div>

       
          <div>
            <label className="block text-sm font-medium mb-2">Property Type *</label>
            <select
              className={inputClass}
              value={form.propertyType}
              onChange={(e) => setForm({ ...form, propertyType: e.target.value })}
            >
              <option value="">Select property type</option>
              <option value="Apartment">Apartment</option>
              <option value="House">House</option>
              <option value="Commercial">Commercial</option>
              <option value="Land">Land</option>
              <option value="Villa">Villa</option>
            </select>
          </div>

         
          {/* <div>
            <label className="block text-sm font-medium mb-2">Images (URLs, comma-separated)</label>
            <textarea
              className={inputClass}
              placeholder="Image URLs separated by commas"
              rows={2}
              value={(form.images || []).join(", ")}
              onChange={(e) => setForm({ ...form, images: e.target.value.split(",").map(url => url.trim()).filter(url => url) })}
            />
          </div> */}
        </div>

        <div className="flex justify-end gap-3 mt-8">
          <button 
            onClick={onClose} 
            className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition font-medium"
          >
            Cancel
          </button>

          <button
            onClick={onSubmit}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium"
          >
            {editMode ? "Update" : "Create"}
          </button>
        </div>
      </div>
    </div>
  );
}