"use client";

import { useState, useRef, useEffect, KeyboardEvent } from "react";
import { useDebounce } from "~/hooks/useDebounce";

interface SearchInputProps {
    label: string;
    value: string;
    onChange: (value: string) => void;
    suggestions: string[];
    placeholder?: string;
    required?: boolean;
    error?: string;
}

export function SearchInput({
    label,
    value,
    onChange,
    suggestions,
    placeholder,
    required,
    error,
}: SearchInputProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [inputValue, setInputValue] = useState(value);
    const [activeIndex, setActiveIndex] = useState(-1);
    const debouncedValue = useDebounce(inputValue, 300);
    const wrapperRef = useRef<HTMLDivElement>(null);
    const listRef = useRef<HTMLUListElement>(null);

    const filteredSuggestions = suggestions.filter((suggestion) =>
        suggestion.toLowerCase().includes(debouncedValue.toLowerCase())
    );

    // Reset active index when suggestions change
    useEffect(() => {
        setActiveIndex(-1);
    }, [debouncedValue]);

    // Close dropdown when clicking outside
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
                setIsOpen(false);
                setActiveIndex(-1);
            }
        }

        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    // Scroll active item into view
    useEffect(() => {
        if (activeIndex >= 0 && listRef.current) {
            const activeItem = listRef.current.children[activeIndex] as HTMLElement;
            if (activeItem) {
                activeItem.scrollIntoView({ block: "nearest" });
            }
        }
    }, [activeIndex]);

    const handleSelect = (suggestion: string) => {
        setInputValue(suggestion);
        onChange(suggestion);
        setIsOpen(false);
        setActiveIndex(-1);
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newValue = e.target.value;
        setInputValue(newValue);
        onChange(newValue);
        setIsOpen(true);
        setActiveIndex(-1);
    };

    const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
        if (!isOpen || filteredSuggestions.length === 0) {
            if (e.key === "ArrowDown" && filteredSuggestions.length > 0) {
                setIsOpen(true);
                setActiveIndex(0);
                e.preventDefault();
            }
            return;
        }

        switch (e.key) {
            case "ArrowDown":
                e.preventDefault();
                setActiveIndex((prev) =>
                    prev < filteredSuggestions.length - 1 ? prev + 1 : prev
                );
                break;

            case "ArrowUp":
                e.preventDefault();
                setActiveIndex((prev) => (prev > 0 ? prev - 1 : 0));
                break;

            case "Enter":
                e.preventDefault();
                if (activeIndex >= 0 && activeIndex < filteredSuggestions.length) {
                    handleSelect(filteredSuggestions[activeIndex]);
                }
                break;

            case "Escape":
                setIsOpen(false);
                setActiveIndex(-1);
                break;

            case "Tab":
                setIsOpen(false);
                setActiveIndex(-1);
                break;
        }
    };

    return (
        <div ref={wrapperRef} className="relative flex flex-col gap-1.5">
            <label className="text-sm font-medium text-gray-700">
                {label}
                {required && <span className="text-red-500 ml-1">*</span>}
            </label>
            <input
                type="text"
                value={inputValue}
                onChange={handleInputChange}
                onFocus={() => setIsOpen(true)}
                onKeyDown={handleKeyDown}
                placeholder={placeholder}
                autoComplete="off"
                className={`
                    w-full px-4 py-2.5 rounded-lg border border-gray-300
                    bg-white text-gray-900
                    focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
                    transition-all duration-200
                    placeholder:text-gray-400
                    ${error ? "border-red-500 focus:ring-red-500" : ""}
                `}
            />

            {/* Suggestions Dropdown */}
            {isOpen && filteredSuggestions.length > 0 && (
                <ul
                    ref={listRef}
                    className="absolute z-10 top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-auto"
                    role="listbox"
                >
                    {filteredSuggestions.map((suggestion, index) => (
                        <li
                            key={index}
                            onClick={() => handleSelect(suggestion)}
                            onMouseEnter={() => setActiveIndex(index)}
                            role="option"
                            aria-selected={activeIndex === index}
                            className={`
                                px-4 py-2.5 cursor-pointer text-gray-900 transition-colors
                                ${activeIndex === index ? "bg-blue-100" : "hover:bg-blue-50"}
                            `}
                        >
                            {suggestion}
                        </li>
                    ))}
                </ul>
            )}

            {error && <p className="text-sm text-red-500">{error}</p>}
        </div>
    );
}