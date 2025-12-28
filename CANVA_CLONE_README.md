# 🎨 DesignStudio - Canva Clone

A complete Canva-like design tool built from scratch with React and TypeScript.

## ✨ Features

### 🎯 **Core Functionality**
- **Drag & Drop Interface** - Intuitive element manipulation
- **Real-time Editing** - Live text editing and property changes
- **Template System** - Pre-built templates for quick starts
- **Multi-element Support** - Text, images, shapes, and frames
- **Undo/Redo** - Full history management
- **Auto-save** - Automatic project saving
- **Export/Import** - JSON-based project files

### 🎨 **Design Tools**
- **Text Editor** - Multiple text styles and formatting
- **Image Library** - Curated stock images
- **Shape Tools** - Rectangles, circles, and custom shapes
- **Property Panel** - Real-time element customization
- **Zoom Controls** - 25% to 200% zoom levels
- **Canvas Management** - Professional canvas workspace

### 🖥️ **User Interface**
- **Purple Theme** - Modern Canva-inspired design (#7c3aed)
- **Responsive Layout** - Works on desktop, tablet, and mobile
- **Professional Header** - File management and project controls
- **Sidebar Navigation** - Tool selection and content panels
- **Properties Panel** - Context-sensitive element controls

## 🚀 **Getting Started**

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation
```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Start API server (if needed)
npm run api
```

### Usage
1. **Choose a Template** - Start with pre-built designs
2. **Add Elements** - Use sidebar tools to add text, images, shapes
3. **Customize** - Edit properties in the right panel
4. **Save & Export** - Download your design as JSON

## 🛠️ **Technical Architecture**

### **Component Structure**
```
src/
├── components/
│   ├── CanvaClone.tsx      # Main application component
│   └── CanvaClone.css      # Complete styling
├── Test.tsx                # Application entry point
└── Test.css               # Legacy styles (minimal)
```

### **Key Technologies**
- **React 18** - Modern React with hooks
- **TypeScript** - Type-safe development
- **CSS3** - Advanced styling with animations
- **HTML5 Canvas** - Element positioning and manipulation

### **State Management**
- **Local State** - React useState for component state
- **History Management** - Custom undo/redo implementation
- **Element Management** - Centralized element state

## 🎯 **Features Breakdown**

### **Header Section**
- **Logo & Branding** - DesignStudio with custom icon
- **File Operations** - Export/Import functionality
- **Project Name** - Editable project title
- **Save Status** - Real-time save indicator
- **Undo/Redo** - History navigation buttons

### **Left Sidebar**
- **Templates** - Pre-built design templates
- **Text Tools** - Heading, subheading, body text options
- **Images** - Curated stock photo library
- **Shapes** - Basic geometric shapes
- **Upload** - File upload interface

### **Main Canvas**
- **Zoom Controls** - 25% to 200% zoom range
- **Element Manipulation** - Drag, resize, edit elements
- **Selection System** - Click to select elements
- **Visual Feedback** - Hover states and selection indicators

### **Right Properties Panel**
- **Position Controls** - X/Y coordinate inputs
- **Size Controls** - Width/height adjustment
- **Text Properties** - Font size and color
- **Shape Properties** - Background color customization

## 🎨 **Design System**

### **Color Palette**
- **Primary Purple**: `#7c3aed` - Main brand color
- **Secondary Purple**: `#a855f7` - Accent color
- **Success Green**: `#10b981` - Success states
- **Warning Orange**: `#f59e0b` - Warning states
- **Danger Red**: `#ef4444` - Error states

### **Typography**
- **Font Family**: `-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto`
- **Heading Sizes**: 24px, 20px, 18px
- **Body Text**: 14px, 16px
- **Small Text**: 12px

### **Spacing System**
- **Base Unit**: 8px
- **Common Gaps**: 8px, 12px, 16px, 20px, 24px
- **Padding**: 8px, 12px, 16px, 24px
- **Margins**: 8px, 16px, 20px, 24px

## 📱 **Responsive Design**

### **Breakpoints**
- **Desktop**: 1200px+
- **Tablet**: 768px - 1199px
- **Mobile**: 480px - 767px
- **Small Mobile**: < 480px

### **Responsive Features**
- **Flexible Layout** - Adapts to screen size
- **Collapsible Sidebars** - Mobile-friendly navigation
- **Touch-friendly** - Optimized for touch devices
- **Scalable Canvas** - Maintains aspect ratio

## 🔧 **Advanced Features**

### **Drag & Drop System**
- **Mouse Events** - Precise mouse tracking
- **Boundary Detection** - Keeps elements within canvas
- **Visual Feedback** - Cursor changes and hover states
- **Smooth Animation** - CSS transitions for interactions

### **History Management**
- **Auto-save** - Saves state every second
- **Undo Stack** - Maintains operation history
- **Redo Capability** - Forward navigation
- **Memory Efficient** - Optimized state storage

### **Performance Optimizations**
- **React.memo** - Component memoization
- **useCallback** - Function memoization
- **CSS Transforms** - Hardware acceleration
- **Lazy Loading** - Efficient resource loading

## 🎯 **Comparison with Original Canva**

### **✅ Implemented Features**
- ✅ Template system
- ✅ Text editing
- ✅ Image library
- ✅ Shape tools
- ✅ Drag & drop
- ✅ Property editing
- ✅ Export functionality
- ✅ Responsive design
- ✅ Professional UI

### **🚧 Future Enhancements**
- 🚧 Advanced text formatting
- 🚧 Layer management
- 🚧 Animation tools
- 🚧 Collaboration features
- 🚧 Cloud storage
- 🚧 Advanced shapes
- 🚧 Filter effects
- 🚧 Multi-page designs

## 🎨 **Usage Examples**

### **Creating a Social Media Post**
1. Click "Templates" → Select "Social Media Post"
2. Edit text by clicking on text elements
3. Replace images by clicking "Images" and selecting new ones
4. Adjust colors in the properties panel
5. Export when finished

### **Adding Custom Elements**
1. Click "Text" → Choose text style → Click to add
2. Click "Images" → Select image → Click to add
3. Click "Shapes" → Choose shape → Click to add
4. Drag elements to position them
5. Use properties panel to customize

### **Keyboard Shortcuts**
- **Ctrl+Z** - Undo
- **Ctrl+Y** - Redo
- **Delete** - Delete selected element
- **Ctrl+S** - Save project
- **Ctrl+E** - Export project

## 🔧 **Development**

### **File Structure**
```
src/components/CanvaClone.tsx
├── Header Component
├── Left Sidebar
├── Content Panel
├── Main Canvas
└── Properties Panel
```

### **State Structure**
```typescript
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
```

### **Key Hooks**
- `useState` - Component state management
- `useRef` - DOM element references
- `useCallback` - Function memoization
- `useEffect` - Side effects and cleanup

## 🎯 **Performance**

### **Optimization Techniques**
- **Component Memoization** - Prevents unnecessary re-renders
- **Event Delegation** - Efficient event handling
- **CSS Transforms** - Hardware-accelerated animations
- **Debounced Updates** - Optimized state updates

### **Memory Management**
- **Cleanup Effects** - Proper event listener cleanup
- **Optimized Images** - Compressed image assets
- **Efficient State** - Minimal state updates
- **Garbage Collection** - Proper object disposal

## 🚀 **Deployment**

### **Build Process**
```bash
# Production build
npm run build

# Preview build
npm run preview
```

### **Environment Variables**
```env
VITE_API_URL=http://localhost:4000
VITE_APP_NAME=DesignStudio
```

## 📄 **License**

This project is built for educational and demonstration purposes. 

---

**Built with ❤️ using React, TypeScript, and modern web technologies.**