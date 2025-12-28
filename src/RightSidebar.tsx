import React, { useMemo, useState } from "react";

interface RightSidebarProps {
  showForm: boolean;
  setShowForm: (v: boolean) => void;
  editorData: any[];
  selectedPageIndex: number;
  setSelectedPageIndex: (index: number) => void;
  extractTextFromHtml: (html: string) => string;
  handleTextChange: (layerId: string, newText: string) => void;
  handleImageChange: (layerId: string, newUrl: string) => void;
  handleImageUpload: (layerId: string, file: File) => void;
}

type TabType = 'pages' | 'text' | 'images';

const RightSidebar: React.FC<RightSidebarProps> = ({
  showForm,
  setShowForm,
  editorData,
  selectedPageIndex,
  setSelectedPageIndex,
  extractTextFromHtml,
  handleTextChange,
  handleImageChange,
  handleImageUpload,
}) => {
  const [activeTab, setActiveTab] = useState<TabType>('text');
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set());

  // Auto-expand all items when tab changes or page changes
  React.useEffect(() => {
    const layers = editorData[selectedPageIndex]?.c || {};
    const allIds = Object.keys(layers);
    setExpandedItems(new Set(allIds));
  }, [activeTab, selectedPageIndex, editorData]);

  const textLayers = useMemo(() => {
    const layers = editorData[selectedPageIndex]?.c || {};
    return Object.entries(layers)
      .filter(([_, value]: [string, any]) => value?.e?.f === "TextLayer")
      .map(([key, value]: [string, any]) => ({
        id: key,
        text: extractTextFromHtml(value.g.v),
      }));
  }, [editorData, selectedPageIndex]);

  const imageLayers = useMemo(() => {
    const layers = editorData[selectedPageIndex]?.c || {};
    return Object.entries(layers)
      .filter(([_, value]: [string, any]) => value?.g?.p?.aj && typeof value.g.p.aj === "string")
      .map(([key, value]: [string, any]) => ({
        id: key,
        url: value.g.p.aj,
        originalUrl: value.g.p.y,
      }));
  }, [editorData, selectedPageIndex]);

  const toggleExpanded = (id: string) => {
    const newExpanded = new Set(expandedItems);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedItems(newExpanded);
  };

  const styles = {
    container: {
      position: "fixed" as const,
      top: 0,
      right: 0,
      height: "100vh",
      width: 420,
      background: "#ffffff",
      borderLeft: "1px solid #e5e7eb",
      boxShadow: "-8px 0 24px rgba(0,0,0,0.08)",
      transform: showForm ? "translateX(0)" : "translateX(100%)",
      transition: "transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
      zIndex: 1000,
      display: "flex",
      flexDirection: "column" as const,
      fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
    },
    header: {
      padding: "20px 24px",
      borderBottom: "1px solid #e5e7eb",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      background: "#fafafa",
    },
    headerTitle: {
      margin: 0,
      fontWeight: 700,
      fontSize: 20,
      color: "#1f2937",
      display: "flex",
      alignItems: "center",
      gap: 10,
    },
    closeBtn: {
      background: "none",
      border: "none",
      fontSize: 24,
      cursor: "pointer",
      color: "#9ca3af",
      transition: "all 0.2s",
      padding: 8,
      borderRadius: 6,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    },
    tabContainer: {
      display: "flex",
      gap: 4,
      padding: "16px 20px 0",
      background: "#ffffff",
      borderBottom: "2px solid #e5e7eb",
    },
    tab: (isActive: boolean) => ({
      flex: 1,
      padding: "12px 16px",
      border: "none",
      background: isActive ? "#7c3aed" : "transparent",
      color: isActive ? "#ffffff" : "#6b7280",
      cursor: "pointer",
      fontSize: 14,
      fontWeight: 600,
      borderRadius: "8px 8px 0 0",
      transition: "all 0.2s",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: 8,
    }),
    content: {
      flex: 1,
      overflowY: "auto" as const,
      padding: 20,
      background: "#fafafa",
    },
    layerCard: {
      marginBottom: 16,
      padding: 16,
      border: "1px solid #e5e7eb",
      borderRadius: 12,
      background: "#ffffff",
      boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
      transition: "all 0.2s",
    },
    layerHeader: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 12,
      cursor: "pointer",
    },
    layerTitle: {
      fontWeight: 600,
      fontSize: 14,
      color: "#374151",
      display: "flex",
      alignItems: "center",
      gap: 8,
    },
    textarea: {
      width: "100%",
      minHeight: 90,
      padding: 12,
      borderRadius: 8,
      border: "2px solid #e5e7eb",
      fontSize: 14,
      resize: "vertical" as const,
      fontFamily: "inherit",
      transition: "border-color 0.2s",
      outline: "none",
    },
    input: {
      width: "100%",
      padding: 12,
      borderRadius: 8,
      border: "2px solid #e5e7eb",
      fontSize: 14,
      marginBottom: 8,
      transition: "border-color 0.2s",
      outline: "none",
    },
    imagePreview: {
      width: "100%",
      height: 180,
      borderRadius: 8,
      marginBottom: 12,
      objectFit: "cover" as const,
      border: "2px solid #e5e7eb",
    },
    uploadBtn: {
      width: "100%",
      padding: 12,
      borderRadius: 8,
      border: "2px dashed #d1d5db",
      background: "#f9fafb",
      cursor: "pointer",
      fontSize: 14,
      color: "#6b7280",
      transition: "all 0.2s",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: 8,
    },
    emptyState: {
      textAlign: "center" as const,
      padding: 40,
      color: "#9ca3af",
    },
    badge: {
      padding: "4px 10px",
      borderRadius: 12,
      fontSize: 11,
      fontWeight: 600,
      background: "#dbeafe",
      color: "#1e40af",
    },
    hint: {
      fontSize: 12,
      color: "#6b7280",
      marginTop: 8,
      display: "flex",
      alignItems: "center",
      gap: 6,
    },
  };

  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.header}>
        <h3 style={styles.headerTitle}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
          </svg>
          Quick Edit Panel
        </h3>
        <button
          onClick={() => setShowForm(false)}
          style={styles.closeBtn}
          onMouseOver={(e) => {
            (e.currentTarget as HTMLButtonElement).style.background = "#f3f4f6";
            (e.currentTarget as HTMLButtonElement).style.color = "#1f2937";
          }}
          onMouseOut={(e) => {
            (e.currentTarget as HTMLButtonElement).style.background = "none";
            (e.currentTarget as HTMLButtonElement).style.color = "#9ca3af";
          }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="18" y1="6" x2="6" y2="18"/>
            <line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>
      </div>

      {/* Tabs */}
      <div style={styles.tabContainer}>
        <button
          style={styles.tab(activeTab === 'pages')}
          onClick={() => setActiveTab('pages')}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="3" width="18" height="18" rx="2"/>
          </svg>
          Pages
        </button>
        <button
          style={styles.tab(activeTab === 'text')}
          onClick={() => setActiveTab('text')}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M4 7V4h16v3M9 20h6M12 4v16"/>
          </svg>
          Text ({textLayers.length})
        </button>
        <button
          style={styles.tab(activeTab === 'images')}
          onClick={() => setActiveTab('images')}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="3" width="18" height="18" rx="2"/>
            <circle cx="8.5" cy="8.5" r="1.5"/>
            <path d="M21 15l-5-5L5 21"/>
          </svg>
          Images ({imageLayers.length})
        </button>
      </div>

      {/* Content */}
      <div style={styles.content}>
        {/* Pages Tab */}
        {activeTab === 'pages' && (
          <div>
            <div style={styles.hint}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/>
                <path d="M12 16v-4M12 8h.01"/>
              </svg>
              Select a page to edit its content
            </div>
            {editorData.map((_, pageIndex) => (
              <div
                key={pageIndex}
                style={{
                  ...styles.layerCard,
                  borderColor: selectedPageIndex === pageIndex ? "#7c3aed" : "#e5e7eb",
                  transform: selectedPageIndex === pageIndex ? "scale(1.02)" : "scale(1)",
                  cursor: "pointer",
                }}
                onClick={() => setSelectedPageIndex(pageIndex)}
              >
                <div style={styles.layerHeader}>
                  <div style={styles.layerTitle}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="3" y="3" width="18" height="18" rx="2"/>
                    </svg>
                    Page {pageIndex + 1}
                    {selectedPageIndex === pageIndex && <span style={styles.badge}>Active</span>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Text Tab */}
        {activeTab === 'text' && (
          <div>
            <div style={styles.hint}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/>
                <path d="M12 16v-4M12 8h.01"/>
              </svg>
              Edit text content directly below
            </div>
            {textLayers.length > 0 ? (
              textLayers.map((layer, index) => (
                <div key={layer.id} style={styles.layerCard}>
                  <div style={styles.layerHeader} onClick={() => toggleExpanded(layer.id)}>
                    <div style={styles.layerTitle}>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M4 7V4h16v3M9 20h6M12 4v16"/>
                      </svg>
                      Text {index + 1}
                      <span style={{...styles.badge, background: "#fef3c7", color: "#92400e"}}>
                        {layer.text.length} chars
                      </span>
                    </div>
                    <svg 
                      width="16" 
                      height="16" 
                      viewBox="0 0 24 24" 
                      fill="none" 
                      stroke="currentColor" 
                      strokeWidth="2"
                      style={{
                        transform: expandedItems.has(layer.id) ? "rotate(180deg)" : "rotate(0deg)",
                        transition: "transform 0.2s",
                      }}
                    >
                      <path d="M6 9l6 6 6-6"/>
                    </svg>
                  </div>
                  {expandedItems.has(layer.id) && (
                    <>
                      <textarea
                        value={layer.text}
                        onChange={(e) => handleTextChange(layer.id, e.target.value)}
                        style={styles.textarea}
                        onFocus={(e) => (e.target.style.borderColor = "#7c3aed")}
                        onBlur={(e) => (e.target.style.borderColor = "#e5e7eb")}
                        placeholder="Enter your text here..."
                      />
                      <div style={{...styles.hint, marginTop: 8}}>
                        💡 Changes are saved automatically
                      </div>
                    </>
                  )}
                </div>
              ))
            ) : (
              <div style={styles.emptyState}>
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" style={{margin: "0 auto 12px"}}>
                  <path d="M4 7V4h16v3M9 20h6M12 4v16"/>
                </svg>
                <p style={{margin: 0, fontWeight: 500}}>No text layers found</p>
                <p style={{margin: "8px 0 0", fontSize: 13}}>Add text to your design from the canvas</p>
              </div>
            )}
          </div>
        )}

        {/* Images Tab */}
        {activeTab === 'images' && (
          <div>
            <div style={styles.hint}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/>
                <path d="M12 16v-4M12 8h.01"/>
              </svg>
              Upload new images or paste URLs
            </div>
            {imageLayers.length > 0 ? (
              imageLayers.map((layer, index) => (
                <div key={layer.id} style={styles.layerCard}>
                  <div style={styles.layerHeader} onClick={() => toggleExpanded(layer.id)}>
                    <div style={styles.layerTitle}>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="3" y="3" width="18" height="18" rx="2"/>
                        <circle cx="8.5" cy="8.5" r="1.5"/>
                        <path d="M21 15l-5-5L5 21"/>
                      </svg>
                      Image {index + 1}
                    </div>
                    <svg 
                      width="16" 
                      height="16" 
                      viewBox="0 0 24 24" 
                      fill="none" 
                      stroke="currentColor" 
                      strokeWidth="2"
                      style={{
                        transform: expandedItems.has(layer.id) ? "rotate(180deg)" : "rotate(0deg)",
                        transition: "transform 0.2s",
                      }}
                    >
                      <path d="M6 9l6 6 6-6"/>
                    </svg>
                  </div>
                  {expandedItems.has(layer.id) && (
                    <>
                      <img
                        src={layer.url}
                        alt={`Image ${index + 1}`}
                        style={styles.imagePreview}
                        onError={(e) => {
                          (e.target as HTMLImageElement).style.display = "none";
                        }}
                      />
                      <input
                        type="text"
                        value={layer.url}
                        onChange={(e) => handleImageChange(layer.id, e.target.value)}
                        placeholder="https://example.com/image.jpg"
                        style={styles.input}
                        onFocus={(e) => (e.target.style.borderColor = "#7c3aed")}
                        onBlur={(e) => (e.target.style.borderColor = "#e5e7eb")}
                      />
                      <label style={styles.uploadBtn}>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/>
                        </svg>
                        Upload Image
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) handleImageUpload(layer.id, file);
                          }}
                          style={{ display: "none" }}
                        />
                      </label>
                    </>
                  )}
                </div>
              ))
            ) : (
              <div style={styles.emptyState}>
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" style={{margin: "0 auto 12px"}}>
                  <rect x="3" y="3" width="18" height="18" rx="2"/>
                  <circle cx="8.5" cy="8.5" r="1.5"/>
                  <path d="M21 15l-5-5L5 21"/>
                </svg>
                <p style={{margin: 0, fontWeight: 500}}>No image layers found</p>
                <p style={{margin: "8px 0 0", fontSize: 13}}>Add images to your design from the canvas</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default RightSidebar;
