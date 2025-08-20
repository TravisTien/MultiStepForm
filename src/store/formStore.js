import { create } from 'zustand';

const useFormData = create((set) => ({
    formData: {
        name: 'ExampleName',
        email: 'Example@example.com',
        phone: '0911123456'
    },
    plan: 'arcade',
    isMonthly: true,
    Additional: {
        onlineService: false,
        largeStroage: false,
        customizableProfile: false,
    },
    errors: '',

    changeFormData: ({ key, value }) => set((state) => ({
        formData: {
            ...state.formData,
            [key]: value,
        }
    })),
    changePlan: (value) => set(state => ({
        ...state,
        plan: value
    })),
    toggleIsMonthly: (() => set(state => ({
        ...state,
        isMonthly: !state.isMonthly
    }))),
    changeAdditional: ((value) => set(state => ({
        ...state,
        Additional: {
            ...state.Additional,
            [value]: !state.Additional[value]
        }
    }))),
    setErrors: ((errors) => set(state => ({
        ...state,
        errors: errors,
    })))
}));

export default useFormData;