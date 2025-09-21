import React, { useState, useRef } from 'react';
import {
    Modal,
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    ScrollView,
    TouchableOpacityProps,
} from 'react-native';

type PillDropdownProps<T> = {
    selectedValue: T,
    onValueChange: (value: T) => void,
    options: T[]
}

export const PillDropdown = <T extends string | number>({ selectedValue, onValueChange, options }: PillDropdownProps<T>) => {
    const [isOpen, setIsOpen] = useState(false);
    // State to store the position of the dropdown
    const [dropdownPosition, setDropdownPosition] = useState({ top: 0, left: 0, width: 0 });
    const pillRef = useRef<TouchableOpacityProps | null>(null);

    const toggleDropdown = () => {
        if (isOpen) {
            setIsOpen(false);
        } else {
            // The 'current' property can be null, so we check for it
            pillRef.current?.measure((fx, fy, width, height, px, py) => {
                setDropdownPosition({
                    top: py + height + 5,
                    left: px,
                    width: width,
                });
                setIsOpen(true);
            });
        }
    };

    const handleSelect = (value: T) => {
        onValueChange(value);
        setIsOpen(false);
    };

    return (
        <>
            {/* 1. The Pill Button */}
            <TouchableOpacity
                ref={pillRef}
                style={styles.pillButton}
                onPress={toggleDropdown}
            >
                <Text style={styles.pillText}>{selectedValue}</Text>
                <Text style={styles.arrow}>▼</Text>
            </TouchableOpacity>

            {/* 2. The Modal for the Dropdown List */}
            <Modal
                visible={isOpen}
                transparent={true}
                onRequestClose={() => setIsOpen(false)}
            >
                <TouchableOpacity
                    style={styles.modalBackdrop}
                    activeOpacity={1}
                    onPressOut={() => setIsOpen(false)}
                >
                    {/* Apply the dynamic position and width here */}
                    <View
                        style={[
                            styles.dropdownContainer,
                            { top: dropdownPosition.top, left: dropdownPosition.left, width: dropdownPosition.width },
                        ]}
                    >
                        <ScrollView>
                            {options.map((option, index) => (
                                <TouchableOpacity
                                    key={option}
                                    style={[
                                        styles.option,
                                        index === options.length - 1 && styles.lastOption,
                                    ]}
                                    onPress={() => handleSelect(option)}
                                >
                                    <Text style={styles.optionText}>{option}</Text>
                                </TouchableOpacity>
                            ))}
                        </ScrollView>
                    </View>
                </TouchableOpacity>
            </Modal>
        </>
    );
};

const styles = StyleSheet.create({
    pillButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: '#DFF3DD',
        borderRadius: 50,
        paddingVertical: 5,
        paddingHorizontal: 15,
        width: 60,
    },
    pillText: {
        fontSize: 16,
        fontWeight: '600',
    },
    arrow: {
        fontSize: 12,
        color: '#888',
    },
    modalBackdrop: {
        flex: 1,
    },
    dropdownContainer: {
        position: 'absolute',
        backgroundColor: '#DFF3DD',
        borderRadius: 10,
        borderColor: '#ccc',
        borderWidth: 1,
        maxHeight: 200,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.02,
        shadowRadius: 1,
        elevation: 2,
    },
    option: {
        padding: 10,
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
        alignItems: 'center',
    },
    lastOption: {
        borderBottomWidth: 0,
    },
    optionText: {
        fontSize: 16,
    },
});