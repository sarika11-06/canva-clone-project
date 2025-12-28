import React, { useState, useRef, useCallback, useEffect } from 'react';
import './CanvaClone.css';

// Types
interface CanvasElement {
  id: string;
  type: 'text' | 'image' | 'shape' | 'frame';
  x: number;
  y: number;
  width: number;
  height: number;
  content?: string;
  src?: string;
  style?: React.CSSProperties;
  rotation?: number;
}

interface Template {
  id: string;
  name: string;
  thumbnail: string;
  elements: CanvasElement[];
}

const CanvaClone: React.FC = () => {
  const [selectedTool, setSelectedTool] = useState<string>('templates');
  const [selectedElement, setSelectedElement] = useState<string | null>(null);
  const [editingElement, setEditingElement] = useState<string | null>(null);
  const [elements, setElements] = useState<CanvasElement[]>([]);
  const [projectName, setProjectName] = useState('Untitled Design');
  const [saving, setSaving] = useState(false);
  const [zoom, setZoom] = useState(100);
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const canvasRef = useRef<HTMLDivElement>(null);

  // Sample templates
  const templates: Template[] = [
    {
      id: '1',
      name: 'Social Media Post',
      thumbnail: 'https://via.placeholder.com/200x200/7c3aed/white?text=Social+Post',
      elements: [
        {
          id: 'template-text-1',
          type: 'text',
          x: 50,
          y: 50,
          width: 300,
          height: 60,
          content: 'Your Brand Name',
          style: { fontSize: '32px', fontWeight: 'bold', color: '#7c3aed' }
        },
        {
          id: 'template-text-2',
          type: 'text',
          x: 50,
          y: 150,
          width: 400,
          height: 40,
          content: 'Create amazing designs with ease',
          style: { fontSize: '18px', color: '#374151' }
        }
      ]
    },
    {
      id: '2',
      name: 'Business Card',
      thumbnail: 'https://via.placeholder.com/200x120/10b981/white?text=Business+Card',
      elements: [
        {
          id: 'business-text-1',
          type: 'text',
          x: 30,
          y: 30,
          width: 200,
          height: 30,
          content: 'John Doe',
          style: { fontSize: '20px', fontWeight: 'bold', color: '#10b981' }
        },
        {
          id: 'business-text-2',
          type: 'text',
          x: 30,
          y: 70,
          width: 200,
          height: 20,
          content: 'CEO & Founder',
          style: { fontSize: '14px', color: '#6b7280' }
        }
      ]
    },
    {
      id: '3',
      name: 'Flyer',
      thumbnail: 'https://via.placeholder.com/200x280/f59e0b/white?text=Flyer',
      elements: [
        {
          id: 'flyer-text-1',
          type: 'text',
          x: 100,
          y: 100,
          width: 400,
          height: 80,
          content: 'GRAND OPENING',
          style: { fontSize: '48px', fontWeight: 'bold', color: '#f59e0b', textAlign: 'center' }
        }
      ]
    }
  ];

  // Sample images
  const sampleImages = [
    'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=300&h=200&fit=crop',
    'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=300&h=200&fit=crop',
    'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=300&h=200&fit=crop',
    'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=300&h=200&fit=crop',
    'https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=300&h=200&fit=crop',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=200&fit=crop'
  ];

  // Load template
  const loadTemplate = useCallback((template: Template) => {
    setElements(template.elements);
    setSelectedElement(null);
    setProjectName(template.name);
  }, []);

  // Add element to canvas
  const addElement = useCallback((type: CanvasElement['type'], content?: string) => {
    const newElement: CanvasElement = {
      id: Date.now().toString(),
      type,
      x: 100 + Math.random() * 100,
      y: 100 + Math.random() * 100,
      width: type === 'text' ? 200 : 150,
      height: type === 'text' ? 50 : 150,
      content: content || (type === 'text' ? 'Click to edit text' : undefined),
      src: type === 'image' ? content : undefined,
      style: {
        fontSize: type === 'text' ? '18px' : undefined,
        fontFamily: type === 'text' ? 'Arial, sans-serif' : undefined,
        color: type === 'text' ? '#000000' : undefined,
        backgroundColor: type === 'shape' ? '#7c3aed' : undefined,
        borderRadius: type === 'shape' ? '8px' : undefined,
      }
    };
    setElements(prev => [...prev, newElement]);
    setSelectedElement(newElement.id);
  }, []);

  // Delete element
  const deleteElement = useCallback((id: string) => {
    setElements(prev => prev.filter(el => el.id !== id));
    setSelectedElement(null);
    setEditingElement(null);
  }, []);

  // Update element
  const updateElement = useCallback((id: string, updates: Partial<CanvasElement>) => {
    setElements(prev => prev.map(el => el.id === id ? { ...el, ...updates } : el));
  }, []);

  // Handle mouse down for dragging
  const handleMouseDown = useCallback((e: React.MouseEvent, elementId: string) => {
    e.preventDefault();
    e.stopPropagation();
    
    const element = elements.find(el => el.id === elementId);
    if (!element) return;

    setSelectedElement(elementId);
    setIsDragging(true);
    
    const rect = e.currentTarget.getBoundingClientRect();
    setDragOffset({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    });
  }, [elements]);

  // Handle mouse move for dragging
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging || !selectedElement || !canvasRef.current) return;

      const canvasRect = canvasRef.current.getBoundingClientRect();
      const newX = e.clientX - canvasRect.left - dragOffset.x;
      const newY = e.clientY - canvasRect.top - dragOffset.y;

      updateElement(selectedElement, {
        x: Math.max(0, Math.min(newX, 800 - 100)), // Keep within canvas bounds
        y: Math.max(0, Math.min(newY, 600 - 100))
      });
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, selectedElement, dragOffset, updateElement]);

  // Save project
  const saveProject = useCallback(() => {
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      console.log('Project saved:', { name: projectName, elements });
    }, 1000);
  }, [projectName, elements]);

  // Export project
  const exportProject = useCallback(() => {
    const dataStr = JSON.stringify({ name: projectName, elements }, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    const exportFileDefaultName = `${projectName}.json`;
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  }, [projectName, elements]);

  // Undo/Redo functionality (basic implementation)
  const [history, setHistory] = useState<CanvasElement[][]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);

  const saveToHistory = useCallback(() => {
    const newHistory = history.slice(0, historyIndex + 1);
    newHistory.push([...elements]);
    setHistory(newHistory);
    setHistoryIndex(newHistory.length - 1);
  }, [elements, history, historyIndex]);

  const undo = useCallback(() => {
    if (historyIndex > 0) {
      setHistoryIndex(historyIndex - 1);
      setElements(history[historyIndex - 1]);
    }
  }, [history, historyIndex]);

  const redo = useCallback(() => {
    if (historyIndex < history.length - 1) {
      setHistoryIndex(historyIndex + 1);
      setElements(history[historyIndex + 1]);
    }
  }, [history, historyIndex]);

  // Auto-save to history when elements change
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (elements.length > 0) {
        saveToHistory();
      }
    }, 1000);

    return () => clearTimeout(timeoutId);
  }, [elements, saveToHistory]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Delete selected element with Delete or Backspace key
      if ((e.key === 'Delete' || e.key === 'Backspace') && selectedElement) {
        // Don't delete if user is editing text
        if (editingElement) return;
        
        e.preventDefault();
        deleteElement(selectedElement);
      }
      
      // Duplicate element with Ctrl+D
      if (e.ctrlKey && e.key === 'd' && selectedElement) {
        e.preventDefault();
        const element = elements.find(el => el.id === selectedElement);
        if (element) {
          const newElement = {
            ...element,
            id: Date.now().toString(),
            x: element.x + 20,
            y: element.y + 20
          };
          setElements(prev => [...prev, newElement]);
          setSelectedElement(newElement.id);
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [selectedElement, editingElement, elements, deleteElement]);

  // Fix text direction for all text elements
  useEffect(() => {
    const textElements = document.querySelectorAll('.canvas-element[data-type="text"] [contenteditable="true"]');
    textElements.forEach((element) => {
      const htmlElement = element as HTMLElement;
      htmlElement.style.direction = 'ltr';
      htmlElement.style.unicodeBidi = 'normal';
      htmlElement.style.textAlign = 'center';
      htmlElement.style.writingMode = 'horizontal-tb';
      htmlElement.style.transform = 'none';
    });
  }, [elements]);

  return (
    <div className="canva-clone">
      {/* Header */}
      <header className="canva-header">
        <div className="header-left">
          <div className="logo">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
              <rect x="3" y="3" width="18" height="18" rx="3" fill="#7c3aed"/>
              <path d="M8 12l2 2 4-4" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <circle cx="16" cy="8" r="2" fill="#a855f7"/>
            </svg>
            <span>DesignStudio</span>
          </div>
          
          <div className="file-menu">
            <button className="header-btn">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                <polyline points="14,2 14,8 20,8"/>
              </svg>
              File
            </button>
            <button className="header-btn" onClick={exportProject}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>
              </svg>
              Export
            </button>
          </div>
        </div>

        <div className="header-center">
          <input 
            type="text" 
            value={projectName}
            onChange={(e) => setProjectName(e.target.value)}
            className="project-name"
          />
          <div className={`save-status ${saving ? 'saving' : 'saved'}`}>
            {saving ? (
              <>
                <div className="spinner"></div>
                <span>Saving...</span>
              </>
            ) : (
              <>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
                <span>Saved</span>
              </>
            )}
          </div>
        </div>

        <div className="header-right">
          <button 
            className="header-btn icon-btn"
            onClick={undo}
            disabled={historyIndex <= 0}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 7v6h6M21 17a9 9 0 00-9-9 9 9 0 00-6 2.3L3 13"/>
            </svg>
          </button>
          <button 
            className="header-btn icon-btn"
            onClick={redo}
            disabled={historyIndex >= history.length - 1}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 7v6h-6M3 17a9 9 0 019-9 9 9 0 016 2.3l3-2.3"/>
            </svg>
          </button>
          <button className="header-btn" onClick={saveProject}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/>
              <polyline points="17 21v-8H7v8"/>
              <polyline points="7 3v5h8"/>
            </svg>
            Save
          </button>
        </div>
      </header>

      <div className="canva-body">
        {/* Text Editing Instructions */}
        {selectedElement && elements.find(el => el.id === selectedElement)?.type === 'text' && !editingElement && (
          <div className="text-instructions show">
            💡 Double-click text to edit, or use the properties panel →
          </div>
        )}

        {/* Keyboard Shortcuts Hint */}
        {selectedElement && (
          <div className="keyboard-hint show">
            <strong>Shortcuts:</strong> Delete/Backspace to delete • Ctrl+D to duplicate
          </div>
        )}

        {/* Left Sidebar */}
        <aside className="left-sidebar">
          <div className="tool-section">
            <button 
              className={`tool-btn ${selectedTool === 'templates' ? 'active' : ''}`}
              onClick={() => setSelectedTool('templates')}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="3" width="18" height="18" rx="2"/>
                <path d="M9 9h6v6H9z"/>
              </svg>
              <span>Templates</span>
            </button>

            <button 
              className={`tool-btn ${selectedTool === 'text' ? 'active' : ''}`}
              onClick={() => setSelectedTool('text')}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="4 7 4 4 20 4 20 7"/>
                <line x1="9" y1="20" x2="15" y2="20"/>
                <line x1="12" y1="4" x2="12" y2="20"/>
              </svg>
              <span>Text</span>
            </button>

            <button 
              className={`tool-btn ${selectedTool === 'images' ? 'active' : ''}`}
              onClick={() => setSelectedTool('images')}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="3" width="18" height="18" rx="2"/>
                <circle cx="8.5" cy="8.5" r="1.5"/>
                <polyline points="21 15 16 10 5 21"/>
              </svg>
              <span>Images</span>
            </button>

            <button 
              className={`tool-btn ${selectedTool === 'shapes' ? 'active' : ''}`}
              onClick={() => setSelectedTool('shapes')}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/>
                <rect x="8" y="8" width="8" height="8" rx="2"/>
              </svg>
              <span>Shapes</span>
            </button>

            <button 
              className={`tool-btn ${selectedTool === 'upload' ? 'active' : ''}`}
              onClick={() => setSelectedTool('upload')}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                <polyline points="17 8 12 3 7 8"/>
                <line x1="12" y1="3" x2="12" y2="15"/>
              </svg>
              <span>Upload</span>
            </button>
          </div>
        </aside>

        {/* Content Panel */}
        <div className="content-panel">
          {selectedTool === 'templates' && (
            <div className="panel-content">
              <h3>Templates</h3>
              <div className="templates-grid">
                {templates.map(template => (
                  <div 
                    key={template.id} 
                    className="template-card"
                    onClick={() => loadTemplate(template)}
                  >
                    <img src={template.thumbnail} alt={template.name} />
                    <p>{template.name}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {selectedTool === 'text' && (
            <div className="panel-content">
              <h3>Add Text</h3>
              <div className="text-options">
                <button 
                  className="text-style-btn"
                  onClick={() => {
                    const newElement: CanvasElement = {
                      id: Date.now().toString(),
                      type: 'text',
                      x: 100 + Math.random() * 100,
                      y: 100 + Math.random() * 100,
                      width: 300,
                      height: 60,
                      content: 'Your Heading Here',
                      style: {
                        fontSize: '32px',
                        fontFamily: 'Arial, sans-serif',
                        fontWeight: 'bold',
                        color: '#1f2937',
                        textAlign: 'center'
                      }
                    };
                    setElements(prev => [...prev, newElement]);
                    setSelectedElement(newElement.id);
                  }}
                >
                  <span style={{ fontSize: '24px', fontWeight: 'bold' }}>Add a heading</span>
                </button>
                <button 
                  className="text-style-btn"
                  onClick={() => {
                    const newElement: CanvasElement = {
                      id: Date.now().toString(),
                      type: 'text',
                      x: 100 + Math.random() * 100,
                      y: 100 + Math.random() * 100,
                      width: 250,
                      height: 40,
                      content: 'Your Subheading',
                      style: {
                        fontSize: '20px',
                        fontFamily: 'Arial, sans-serif',
                        fontWeight: '600',
                        color: '#374151',
                        textAlign: 'center'
                      }
                    };
                    setElements(prev => [...prev, newElement]);
                    setSelectedElement(newElement.id);
                  }}
                >
                  <span style={{ fontSize: '18px', fontWeight: '600' }}>Add a subheading</span>
                </button>
                <button 
                  className="text-style-btn"
                  onClick={() => {
                    const newElement: CanvasElement = {
                      id: Date.now().toString(),
                      type: 'text',
                      x: 100 + Math.random() * 100,
                      y: 100 + Math.random() * 100,
                      width: 300,
                      height: 80,
                      content: 'Add your body text here. Click to edit and customize.',
                      style: {
                        fontSize: '16px',
                        fontFamily: 'Arial, sans-serif',
                        color: '#6b7280',
                        textAlign: 'left',
                        lineHeight: '1.5'
                      }
                    };
                    setElements(prev => [...prev, newElement]);
                    setSelectedElement(newElement.id);
                  }}
                >
                  <span style={{ fontSize: '14px' }}>Add body text</span>
                </button>
              </div>
            </div>
          )}

          {selectedTool === 'images' && (
            <div className="panel-content">
              <h3>Images</h3>
              <div className="images-grid">
                {sampleImages.map((src, index) => (
                  <div 
                    key={index} 
                    className="image-card"
                    onClick={() => addElement('image', src)}
                  >
                    <img src={src} alt={`Sample ${index + 1}`} />
                  </div>
                ))}
              </div>
            </div>
          )}

          {selectedTool === 'shapes' && (
            <div className="panel-content">
              <h3>Shapes</h3>
              <div className="shapes-grid">
                <button 
                  className="shape-btn"
                  onClick={() => addElement('shape')}
                >
                  <div className="shape-preview rectangle"></div>
                  <span>Rectangle</span>
                </button>
                <button 
                  className="shape-btn"
                  onClick={() => addElement('shape')}
                >
                  <div className="shape-preview circle"></div>
                  <span>Circle</span>
                </button>
              </div>
            </div>
          )}

          {selectedTool === 'upload' && (
            <div className="panel-content">
              <h3>Upload</h3>
              <div className="upload-area">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                  <polyline points="17 8 12 3 7 8"/>
                  <line x1="12" y1="3" x2="12" y2="15"/>
                </svg>
                <p>Drag and drop files here</p>
                <button className="upload-btn">Choose files</button>
              </div>
            </div>
          )}
        </div>

        {/* Main Canvas */}
        <main className="canvas-area">
          <div className="canvas-toolbar">
            <div className="zoom-controls">
              <button onClick={() => setZoom(Math.max(25, zoom - 25))}>-</button>
              <span>{zoom}%</span>
              <button onClick={() => setZoom(Math.min(200, zoom + 25))}>+</button>
            </div>
          </div>
          
          <div className="canvas-container">
            <div 
              ref={canvasRef}
              className="canvas"
              style={{ transform: `scale(${zoom / 100})` }}
              onClick={() => setSelectedElement(null)}
            >
              {elements.map(element => (
                <div
                  key={element.id}
                  className={`canvas-element ${selectedElement === element.id ? 'selected' : ''} ${editingElement === element.id ? 'editing' : ''}`}
                  data-type={element.type}
                  style={{
                    position: 'absolute',
                    left: element.x,
                    top: element.y,
                    width: element.width,
                    height: element.height,
                    cursor: element.type === 'text' ? 'text' : (isDragging ? 'grabbing' : 'grab'),
                    ...element.style,
                    transform: element.rotation ? `rotate(${element.rotation}deg)` : undefined,
                  }}
                  onMouseDown={(e) => {
                    if (element.type === 'text') {
                      // For text elements, only start dragging if not clicking on the text content
                      const target = e.target as HTMLElement;
                      if (target.contentEditable === 'true') {
                        return; // Don't start dragging when clicking on editable text
                      }
                    }
                    handleMouseDown(e, element.id);
                  }}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedElement(element.id);
                  }}
                >
                  {element.type === 'text' && (
                    <>
                      <div 
                        contentEditable
                        suppressContentEditableWarning
                        onFocus={() => {
                          setEditingElement(element.id);
                          // Ensure proper text direction when focused
                          const target = document.activeElement as HTMLElement;
                          if (target) {
                            target.style.direction = 'ltr';
                            target.style.unicodeBidi = 'normal';
                            target.style.textAlign = 'center';
                          }
                        }}
                        onBlur={(e) => {
                          updateElement(element.id, { content: e.currentTarget.textContent || '' });
                          setEditingElement(null);
                        }}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' && !e.shiftKey) {
                            e.preventDefault();
                            e.currentTarget.blur();
                          }
                          if (e.key === 'Escape') {
                            e.currentTarget.blur();
                          }
                          e.stopPropagation();
                        }}
                        onInput={(e) => {
                          // Ensure text flows left-to-right
                          const target = e.currentTarget;
                          target.style.direction = 'ltr';
                          target.style.unicodeBidi = 'normal';
                          target.style.textAlign = 'center';
                          
                          // Real-time update while typing
                          const newContent = target.textContent || '';
                          updateElement(element.id, { content: newContent });
                        }}
                        onDoubleClick={(e) => {
                          e.stopPropagation();
                          // Focus the text for editing
                          const target = e.currentTarget;
                          target.focus();
                          setEditingElement(element.id);
                          // Select all text for easy editing
                          setTimeout(() => {
                            const range = document.createRange();
                            range.selectNodeContents(target);
                            const selection = window.getSelection();
                            selection?.removeAllRanges();
                            selection?.addRange(range);
                          }, 0);
                        }}
                        onClick={(e) => {
                          e.stopPropagation();
                          // Single click to focus and place cursor
                          const target = e.currentTarget;
                          target.focus();
                          setEditingElement(element.id);
                          
                          // Force proper text direction
                          target.style.direction = 'ltr';
                          target.style.unicodeBidi = 'normal';
                          target.style.textAlign = 'center';
                          target.style.writingMode = 'horizontal-tb';
                        }}
                        style={{ 
                          width: '100%', 
                          height: '100%', 
                          outline: 'none',
                          padding: '8px',
                          cursor: 'text',
                          minHeight: '20px',
                          wordWrap: 'break-word',
                          whiteSpace: 'pre-wrap',
                          userSelect: 'text',
                          direction: 'ltr',
                          textAlign: 'center',
                          display: 'block',
                          overflow: 'hidden',
                          transform: 'none',
                          unicodeBidi: 'normal',
                          writingMode: 'horizontal-tb',
                          lineHeight: '1.4',
                          boxSizing: 'border-box'
                        }}
                        dangerouslySetInnerHTML={{ 
                          __html: element.content || 'Click to edit text' 
                        }}
                      />
                      {selectedElement === element.id && !editingElement && (
                        <div className="text-edit-hint">Double-click to edit text</div>
                      )}
                      {editingElement === element.id && (
                        <div className="text-format-hint">Press Enter to finish editing</div>
                      )}
                    </>
                  )}
                  {element.type === 'image' && (
                    <img 
                      src={element.src} 
                      alt="Canvas element" 
                      style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '4px' }}
                      draggable={false}
                    />
                  )}
                  {element.type === 'shape' && (
                    <div style={{ width: '100%', height: '100%' }}></div>
                  )}
                  
                  {/* Element controls - shows on hover or when selected */}
                  <div className="element-controls">
                    <button 
                      className="control-btn duplicate-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        // Duplicate element
                        const newElement = {
                          ...element,
                          id: Date.now().toString(),
                          x: element.x + 20,
                          y: element.y + 20
                        };
                        setElements(prev => [...prev, newElement]);
                        setSelectedElement(newElement.id);
                      }}
                      title="Duplicate element"
                    >
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
                        <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
                      </svg>
                    </button>
                    <button 
                      className="control-btn delete-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteElement(element.id);
                      }}
                      title="Delete element"
                    >
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/>
                      </svg>
                    </button>
                  </div>
                </div>
              ))}
              
              {elements.length === 0 && (
                <div className="canvas-empty-state">
                  <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                    <rect x="3" y="3" width="18" height="18" rx="2"/>
                    <path d="M9 9h6v6H9z"/>
                  </svg>
                  <h3>Start creating</h3>
                  <p>Choose a template or add elements from the sidebar</p>
                </div>
              )}
            </div>
          </div>
        </main>

        {/* Right Properties Panel */}
        {selectedElement && (
          <aside className="right-sidebar">
            <div className="properties-panel">
              <h3>Properties</h3>
              {(() => {
                const element = elements.find(el => el.id === selectedElement);
                if (!element) return null;
                
                return (
                  <>
                    <div className="property-group">
                      <label>Position</label>
                      <div className="input-group">
                        <input 
                          type="number" 
                          value={Math.round(element.x)}
                          onChange={(e) => updateElement(element.id, { x: parseInt(e.target.value) || 0 })}
                          placeholder="X" 
                        />
                        <input 
                          type="number" 
                          value={Math.round(element.y)}
                          onChange={(e) => updateElement(element.id, { y: parseInt(e.target.value) || 0 })}
                          placeholder="Y" 
                        />
                      </div>
                    </div>
                    <div className="property-group">
                      <label>Size</label>
                      <div className="input-group">
                        <input 
                          type="number" 
                          value={Math.round(element.width)}
                          onChange={(e) => updateElement(element.id, { width: parseInt(e.target.value) || 0 })}
                          placeholder="Width" 
                        />
                        <input 
                          type="number" 
                          value={Math.round(element.height)}
                          onChange={(e) => updateElement(element.id, { height: parseInt(e.target.value) || 0 })}
                          placeholder="Height" 
                        />
                      </div>
                    </div>
                    {element.type === 'text' && (
                      <>
                        <div className="property-group">
                          <label>Font Size</label>
                          <input 
                            type="number" 
                            value={parseInt(element.style?.fontSize as string) || 18}
                            onChange={(e) => updateElement(element.id, { 
                              style: { ...element.style, fontSize: `${e.target.value}px` }
                            })}
                          />
                        </div>
                        <div className="property-group">
                          <label>Color</label>
                          <input 
                            type="color" 
                            value={element.style?.color as string || '#000000'}
                            onChange={(e) => updateElement(element.id, { 
                              style: { ...element.style, color: e.target.value }
                            })}
                          />
                        </div>
                      </>
                    )}
                    {element.type === 'shape' && (
                      <div className="property-group">
                        <label>Background Color</label>
                        <input 
                          type="color" 
                          value={element.style?.backgroundColor as string || '#7c3aed'}
                          onChange={(e) => updateElement(element.id, { 
                            style: { ...element.style, backgroundColor: e.target.value }
                          })}
                        />
                      </div>
                    )}
                  </>
                );
              })()}
            </div>
          </aside>
        )}
      </div>
    </div>
  );
};

export default CanvaClone;