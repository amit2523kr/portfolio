import { useState } from "react";
import { Camera, Compass, Layers, Link as LinkIcon, RotateCcw, Sparkles } from "lucide-react";
import { SECTION_WAYPOINTS } from "../3d/ScrollCameraRig";

interface SplineToolbarProps {
  activeSection: string;
  activeSectionIndex: number;
  splineUrl: string;
  onSplineUrlChange: (url: string) => void;
  onJumpToSection: (sectionId: string) => void;
  onResetCamera: () => void;
}

export function SplineToolbar({
  activeSection,
  activeSectionIndex,
  splineUrl,
  onSplineUrlChange,
  onJumpToSection,
  onResetCamera,
}: SplineToolbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [customInput, setCustomInput] = useState(splineUrl);

  const handleApplyUrl = (e: React.FormEvent) => {
    e.preventDefault();
    onSplineUrlChange(customInput.trim());
  };

  return (
    <div className="spline-toolbar-container">
      <button
        className="spline-toolbar-trigger"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle 3D Scene & Camera Rig Controls"
      >
        <Sparkles size={16} />
        <span>3D Camera & Spline Rig</span>
        <span className="section-badge">
          {SECTION_WAYPOINTS[activeSectionIndex]?.name || activeSection}
        </span>
      </button>

      {isOpen && (
        <div className="spline-toolbar-panel glass-panel">
          <div className="toolbar-header">
            <h4>
              <Compass size={18} />
              R3F Camera & Spline Scene Rig
            </h4>
            <button className="icon-btn" onClick={onResetCamera} title="Reset Camera">
              <RotateCcw size={15} />
            </button>
          </div>

          <div className="toolbar-section">
            <label className="toolbar-label">
              <Camera size={14} />
              Scroll Camera Rig Trajectory
            </label>
            <div className="section-buttons">
              {SECTION_WAYPOINTS.map((wp, index) => (
                <button
                  key={wp.id}
                  className={`waypoint-btn ${activeSectionIndex === index ? "active" : ""}`}
                  onClick={() => onJumpToSection(wp.id)}
                >
                  <span className="dot" />
                  {wp.name}
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={handleApplyUrl} className="toolbar-section">
            <label className="toolbar-label">
              <Layers size={14} />
              Spline 3D Scene URL (.splinecode)
            </label>
            <div className="input-group">
              <input
                type="text"
                placeholder="https://prod.spline.design/.../scene.splinecode"
                value={customInput}
                onChange={(e) => setCustomInput(e.target.value)}
              />
              <button type="submit" className="apply-btn">
                <LinkIcon size={14} />
                Load
              </button>
            </div>
            {splineUrl && (
              <button
                type="button"
                className="clear-btn"
                onClick={() => {
                  setCustomInput("");
                  onSplineUrlChange("");
                }}
              >
                Reset to Procedural Spline
              </button>
            )}
          </form>
        </div>
      )}
    </div>
  );
}
