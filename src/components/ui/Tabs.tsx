import { useState, useRef, useEffect } from 'react';
import './Tabs.css';

interface Tab {
    label: string;
    content: React.ReactNode;
    disabled?: boolean;
}

interface TabsProps {
    tabs: Tab[];
    defaultTab?: number;
    onChange?: (index: number) => void;
}

export function Tabs({ tabs, defaultTab = 0, onChange }: TabsProps) {
    const [activeTab, setActiveTab] = useState(defaultTab);
    const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

    useEffect(() => {
        tabRefs.current = tabRefs.current.slice(0, tabs.length);
    }, [tabs.length]);

    const handleTabClick = (index: number) => {
        if (!tabs[index].disabled) {
            setActiveTab(index);
            onChange?.(index);
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
        let newIndex = index;

        switch (e.key) {
            case 'ArrowLeft':
                e.preventDefault();
                newIndex = index - 1;
                if (newIndex < 0) newIndex = tabs.length - 1;
                // Skip disabled tabs
                while (tabs[newIndex].disabled && newIndex !== index) {
                    newIndex--;
                    if (newIndex < 0) newIndex = tabs.length - 1;
                }
                break;

            case 'ArrowRight':
                e.preventDefault();
                newIndex = index + 1;
                if (newIndex >= tabs.length) newIndex = 0;
                // Skip disabled tabs
                while (tabs[newIndex].disabled && newIndex !== index) {
                    newIndex++;
                    if (newIndex >= tabs.length) newIndex = 0;
                }
                break;

            case 'Home':
                e.preventDefault();
                newIndex = 0;
                // Skip disabled tabs
                while (tabs[newIndex].disabled && newIndex < tabs.length - 1) {
                    newIndex++;
                }
                break;

            case 'End':
                e.preventDefault();
                newIndex = tabs.length - 1;
                // Skip disabled tabs
                while (tabs[newIndex].disabled && newIndex > 0) {
                    newIndex--;
                }
                break;

            default:
                return;
        }

        if (newIndex !== index) {
            setActiveTab(newIndex);
            onChange?.(newIndex);
            tabRefs.current[newIndex]?.focus();
        }
    };

    return (
        <div className="tabs">
            {/* Tab List */}
            <div className="tabs__list" role="tablist">
                {tabs.map((tab, index) => (
                    <button
                        key={index}
                        ref={(el) => { tabRefs.current[index] = el; }}
                        role="tab"
                        aria-selected={activeTab === index}
                        aria-controls={`tabpanel-${index}`}
                        id={`tab-${index}`}
                        tabIndex={activeTab === index ? 0 : -1}
                        disabled={tab.disabled}
                        className={`tabs__tab${activeTab === index ? ' tabs__tab--active' : ''}${tab.disabled ? ' tabs__tab--disabled' : ''}`}
                        onClick={() => handleTabClick(index)}
                        onKeyDown={(e) => handleKeyDown(e, index)}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>

            {/* Tab Panels */}
            <div
                role="tabpanel"
                id={`tabpanel-${activeTab}`}
                aria-labelledby={`tab-${activeTab}`}
                className="tabs__panel"
            >
                {tabs[activeTab].content}
            </div>
        </div>
    );
}
