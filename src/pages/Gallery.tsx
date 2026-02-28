import { useState, useMemo } from "react";
import { 
  Check, 
  Heart, 
  Download, 
  FolderInput, 
  Trash2, 
  Grid, 
  List, 
  ChevronDown, 
  Clock, 
  ImagePlus,
  CheckSquare,
  Image as ImageIcon
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useMemories, Asset } from "../context/MemoriesContext";

export default function Gallery() {
  const { 
    assets, 
    deleteAssets, 
    toggleFavorite, 
    bulkToggleFavorite,
    searchQuery,
    locationQuery,
    activeFilter
  } = useMemories();

  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [isSelectMode, setIsSelectMode] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  // Filtering logic
  const filteredAssets = useMemo(() => {
    return assets.filter(asset => {
      const matchesSearch = asset.title.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesLocation = !locationQuery || (asset.location && asset.location.toLowerCase().includes(locationQuery.toLowerCase()));
      const matchesType = activeFilter === 'All' || asset.type === activeFilter.toLowerCase().slice(0, -1);
      return matchesSearch && matchesLocation && matchesType;
    });
  }, [assets, searchQuery, locationQuery, activeFilter]);

  const toggleSelect = (id: number) => {
    setSelectedIds(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const selectAll = () => setSelectedIds(filteredAssets.map(a => a.id));
  const deselectAll = () => setSelectedIds([]);

  const handleBulkDelete = () => {
    if (confirm(`Are you sure you want to delete ${selectedIds.length} items?`)) {
      deleteAssets(selectedIds);
      setSelectedIds([]);
    }
  };

  const handleDownload = (asset: Asset) => {
    const link = document.createElement('a');
    link.href = asset.url;
    link.download = asset.title;
    link.target = "_blank";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleBulkDownload = () => {
    selectedIds.forEach(id => {
      const asset = assets.find(a => a.id === id);
      if (asset) handleDownload(asset);
    });
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-slate-50 relative">
      {/* Gallery Header Controls */}
      <div className="p-8 pb-0">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight mb-1">Photos</h2>
            <p className="text-slate-500 text-sm font-medium">Manage and organize your visual history</p>
          </div>
          
          <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0 no-scrollbar">
            <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white border border-slate-200 text-sm font-bold text-slate-700 hover:bg-slate-50 transition-colors">
              <Clock className="w-4 h-4" />
              Recent
              <ChevronDown className="w-4 h-4" />
            </button>
            <button 
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white border border-slate-200 text-sm font-bold text-slate-700 hover:bg-slate-50 transition-colors"
            >
              <Heart className={`w-4 h-4 ${assets.some(a => a.isFavorite) ? "text-red-500 fill-red-500" : "text-slate-400"}`} />
              Favorites ({assets.filter(a => a.isFavorite).length})
            </button>
            <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white border border-slate-200 text-sm font-bold text-slate-700 hover:bg-slate-50 transition-colors">
              <ImageIcon className="w-4 h-4" />
              Albums
              <ChevronDown className="w-4 h-4" />
            </button>
            <div className="h-8 w-px bg-slate-200 mx-2"></div>
            <button 
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-lg border transition-all ${viewMode === 'grid' ? "bg-white border-slate-200 text-blue-600 shadow-sm" : "text-slate-400 hover:text-slate-600 border-transparent"}`}
            >
              <Grid className="w-4 h-4" />
            </button>
            <button 
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-lg border transition-all ${viewMode === 'list' ? "bg-white border-slate-200 text-blue-600 shadow-sm" : "text-slate-400 hover:text-slate-600 border-transparent"}`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Photos Content */}
      <div className="flex-1 overflow-y-auto p-8 pt-0">
        {filteredAssets.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center text-slate-300 mb-6">
              <ImageIcon className="w-10 h-10" />
            </div>
            <h3 className="text-xl font-black text-slate-900 mb-2">No memories found</h3>
            <p className="text-slate-500 font-medium max-w-xs mx-auto">
              Try adjusting your search or filters to find what you're looking for.
            </p>
          </div>
        ) : viewMode === 'grid' ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-4">
            {filteredAssets.map((asset) => {
              const isSelected = selectedIds.includes(asset.id);
              const isFavorited = asset.isFavorite;
              return (
                <motion.div
                  key={asset.id}
                  layout
                  onClick={() => isSelectMode ? toggleSelect(asset.id) : null}
                  className={`group relative aspect-square rounded-xl overflow-hidden bg-slate-200 cursor-pointer shadow-sm transition-all duration-300 ${
                    isSelected ? "ring-4 ring-blue-600" : ""
                  }`}
                >
                  {/* Checkbox Overlay */}
                  <div 
                    className={`absolute top-2 left-2 z-20 transition-opacity duration-200 ${
                      isSelectMode || isSelected ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                    }`}
                    onClick={(e) => {
                      e.stopPropagation();
                      if (!isSelectMode) setIsSelectMode(true);
                      toggleSelect(asset.id);
                    }}
                  >
                    <div className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${
                      isSelected 
                        ? "bg-blue-600 border-blue-600" 
                        : "bg-black/20 border-white/50 backdrop-blur-sm"
                    }`}>
                      {isSelected && <Check className="w-3.5 h-3.5 text-white stroke-[3px]" />}
                    </div>
                  </div>

                  {/* Image */}
                  <div className={`absolute inset-0 transition-opacity duration-300 ${isSelected ? "opacity-60" : "opacity-100"}`}>
                    <img 
                      src={asset.url} 
                      alt={asset.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  {/* Info Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-3">
                    <p className="text-white text-xs font-bold truncate">{asset.title}</p>
                    <p className="text-white/70 text-[10px] font-medium">{asset.date}</p>
                    {asset.location && (
                      <p className="text-white/50 text-[8px] font-bold uppercase tracking-widest mt-0.5">{asset.location}</p>
                    )}
                  </div>

                  {/* Favorite Button */}
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleFavorite(asset.id);
                    }}
                    className={`absolute top-2 right-2 p-1.5 rounded-full backdrop-blur-md transition-all opacity-0 group-hover:opacity-100 ${
                      isFavorited ? "bg-red-500 text-white opacity-100" : "bg-black/20 text-white hover:bg-red-500"
                    }`}
                  >
                    <Heart className={`w-3.5 h-3.5 ${isFavorited ? "fill-current" : ""}`} />
                  </button>
                </motion.div>
              );
            })}

            {/* Add More Placeholder */}
            <div className="group relative aspect-square rounded-xl overflow-hidden border-2 border-dashed border-slate-300 flex flex-col items-center justify-center hover:bg-white hover:border-blue-400 transition-all cursor-pointer">
              <ImagePlus className="w-8 h-8 text-slate-300 group-hover:text-blue-400 mb-2" />
              <span className="text-xs font-bold text-slate-400 group-hover:text-blue-500">Add more</span>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200">
                  <th className="p-4 w-12 text-center">
                    <button 
                      onClick={selectedIds.length === filteredAssets.length ? deselectAll : selectAll}
                      className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-colors mx-auto ${
                        selectedIds.length === filteredAssets.length && filteredAssets.length > 0
                          ? "bg-blue-600 border-blue-600" 
                          : "bg-white border-slate-300"
                      }`}
                    >
                      {selectedIds.length === filteredAssets.length && filteredAssets.length > 0 && <Check className="w-3.5 h-3.5 text-white stroke-[3px]" />}
                    </button>
                  </th>
                  <th className="p-4 text-xs font-black text-slate-400 uppercase tracking-widest">Item</th>
                  <th className="p-4 text-xs font-black text-slate-400 uppercase tracking-widest">Location</th>
                  <th className="p-4 text-xs font-black text-slate-400 uppercase tracking-widest">Date Added</th>
                  <th className="p-4 text-xs font-black text-slate-400 uppercase tracking-widest text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredAssets.map((asset) => {
                  const isSelected = selectedIds.includes(asset.id);
                  const isFavorited = asset.isFavorite;
                  return (
                    <tr 
                      key={asset.id}
                      className={`border-b border-slate-100 hover:bg-slate-50 transition-colors group ${isSelected ? "bg-blue-50/50" : ""}`}
                    >
                      <td className="p-4 text-center">
                        <button 
                          onClick={() => toggleSelect(asset.id)}
                          className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-colors mx-auto ${
                            isSelected 
                              ? "bg-blue-600 border-blue-600" 
                              : "bg-white border-slate-300"
                          }`}
                        >
                          {isSelected && <Check className="w-3.5 h-3.5 text-white stroke-[3px]" />}
                        </button>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg overflow-hidden bg-slate-100 shrink-0">
                            <img src={asset.url} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                          </div>
                          <div>
                            <p className="text-sm font-bold text-slate-900">{asset.title}</p>
                            <p className="text-[10px] font-medium text-slate-400 uppercase tracking-wider">{asset.type}</p>
                          </div>
                        </div>
                      </td>
                      <td className="p-4 text-sm font-medium text-slate-500">{asset.location || "N/A"}</td>
                      <td className="p-4 text-sm font-medium text-slate-500">{asset.date}</td>
                      <td className="p-4 text-right">
                        <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button 
                            onClick={() => toggleFavorite(asset.id)}
                            className={`p-2 rounded-lg transition-colors ${isFavorited ? "text-red-500 bg-red-50" : "text-slate-400 hover:bg-slate-100"}`}
                          >
                            <Heart className={`w-4 h-4 ${isFavorited ? "fill-current" : ""}`} />
                          </button>
                          <button 
                            onClick={() => handleDownload(asset)}
                            className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                          >
                            <Download className="w-4 h-4" />
                          </button>
                          <button 
                            onClick={() => deleteAssets([asset.id])}
                            className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Selection Action Bar */}
      <AnimatePresence>
        {selectedIds.length > 0 && (
          <motion.div 
            initial={{ y: 100, x: "-50%", opacity: 0 }}
            animate={{ y: 0, x: "-50%", opacity: 1 }}
            exit={{ y: 100, x: "-50%", opacity: 0 }}
            className="fixed bottom-8 left-1/2 z-50 bg-slate-900 text-white rounded-2xl shadow-2xl p-4 flex items-center gap-6 border border-white/10"
          >
            <div className="flex items-center gap-4 border-r border-slate-700 pr-6">
              <div className="flex items-center gap-2">
                <span className="bg-blue-600 text-white w-6 h-6 rounded-full flex items-center justify-center text-xs font-black">
                  {selectedIds.length}
                </span>
                <span className="text-sm font-bold">Items selected</span>
              </div>
              <div className="flex gap-4">
                <button 
                  onClick={selectAll}
                  className="text-[10px] font-black text-slate-400 hover:text-white transition-colors uppercase tracking-widest"
                >
                  Select All
                </button>
                <button 
                  onClick={deselectAll}
                  className="text-[10px] font-black text-slate-400 hover:text-white transition-colors uppercase tracking-widest"
                >
                  Deselect All
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button 
                onClick={handleBulkDownload}
                className="p-2 hover:bg-slate-800 rounded-lg transition-colors flex flex-col items-center gap-1 group"
              >
                <Download className="w-5 h-5" />
                <span className="text-[10px] font-bold text-slate-400 group-hover:text-white">Download</span>
              </button>
              <button className="p-2 hover:bg-slate-800 rounded-lg transition-colors flex flex-col items-center gap-1 group">
                <FolderInput className="w-5 h-5" />
                <span className="text-[10px] font-bold text-slate-400 group-hover:text-white">Move</span>
              </button>
              <button 
                onClick={() => bulkToggleFavorite(selectedIds)}
                className="p-2 hover:bg-slate-800 rounded-lg transition-colors flex flex-col items-center gap-1 group"
              >
                <Heart className={`w-5 h-5 ${selectedIds.every(id => assets.find(a => a.id === id)?.isFavorite) ? "text-red-500 fill-red-500" : ""}`} />
                <span className="text-[10px] font-bold text-slate-400 group-hover:text-white">Favorite</span>
              </button>
              <button 
                onClick={handleBulkDelete}
                className="p-2 hover:bg-red-500/20 text-red-400 hover:text-red-500 rounded-lg transition-colors flex flex-col items-center gap-1 group"
              >
                <Trash2 className="w-5 h-5" />
                <span className="text-[10px] font-bold text-red-400 group-hover:text-red-500">Delete</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Select Mode Toggle (Mobile/Quick Access) */}
      {!selectedIds.length && (
        <button 
          onClick={() => setIsSelectMode(!isSelectMode)}
          className={`fixed bottom-8 right-8 z-40 p-4 rounded-full shadow-xl transition-all ${
            isSelectMode ? "bg-blue-600 text-white" : "bg-white text-slate-600 hover:bg-slate-50"
          }`}
        >
          <CheckSquare className="w-6 h-6" />
        </button>
      )}
    </div>
  );
}
