declare const __VLS_template: () => {
    __VLS_Slots: {
        default?: (props: {}) => any;
    };
};
type __VLS_Slots = ReturnType<typeof __VLS_template>['__VLS_Slots'];
declare const __VLS_base: import('../../../vue/dist/vue.esm-bundler.js').DefineComponent<import('../../../vue/dist/vue.esm-bundler.js').ExtractPropTypes<{
    onClickFunction: {
        type: FunctionConstructor;
        required: true;
    };
    tooltip: {
        type: (BooleanConstructor | StringConstructor)[];
        default: boolean;
    };
    ariaLabel: {
        type: StringConstructor;
        default: string;
    };
    ariaPressed: {
        type: BooleanConstructor;
        default: undefined;
    };
    showOutline: {
        type: BooleanConstructor;
        default: boolean;
    };
    disabled: {
        type: BooleanConstructor;
        default: boolean;
    };
}>, {}, {}, {}, {}, import('../../../vue/dist/vue.esm-bundler.js').ComponentOptionsMixin, import('../../../vue/dist/vue.esm-bundler.js').ComponentOptionsMixin, {}, string, import('../../../vue/dist/vue.esm-bundler.js').PublicProps, Readonly<import('../../../vue/dist/vue.esm-bundler.js').ExtractPropTypes<{
    onClickFunction: {
        type: FunctionConstructor;
        required: true;
    };
    tooltip: {
        type: (BooleanConstructor | StringConstructor)[];
        default: boolean;
    };
    ariaLabel: {
        type: StringConstructor;
        default: string;
    };
    ariaPressed: {
        type: BooleanConstructor;
        default: undefined;
    };
    showOutline: {
        type: BooleanConstructor;
        default: boolean;
    };
    disabled: {
        type: BooleanConstructor;
        default: boolean;
    };
}>> & Readonly<{}>, {
    tooltip: string | boolean;
    disabled: boolean;
    ariaLabel: string;
    ariaPressed: boolean;
    showOutline: boolean;
}, {}, {}, {}, string, import('../../../vue/dist/vue.esm-bundler.js').ComponentProvideOptions, true, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
