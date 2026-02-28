import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import Gallery from "./pages/Gallery";
import Chat from "./pages/Chat";
import Files from "./pages/Files";
import MapView from "./pages/MapView";
import Favorites from "./pages/Favorites";
import Archive from "./pages/Archive";
import Analytics from "./pages/Analytics";
import Uploads from "./pages/Uploads";
import Trash from "./pages/Trash";
import UploadModal from "./components/UploadModal";

import { MemoriesProvider } from "./context/MemoriesContext";

export default function App() {
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);

  return (
    <MemoriesProvider>
      <Router>
        <Layout onUploadClick={() => setIsUploadModalOpen(true)}>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/messages" element={<Chat />} />
            <Route path="/files" element={<Files />} />
            <Route path="/map" element={<MapView />} />
            <Route path="/favorites" element={<Favorites />} />
            <Route path="/archive" element={<Archive />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/uploads" element={<Uploads />} />
            <Route path="/trash" element={<Trash />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Layout>
        <UploadModal 
          isOpen={isUploadModalOpen} 
          onClose={() => setIsUploadModalOpen(false)} 
        />
      </Router>
    </MemoriesProvider>
  );
}
