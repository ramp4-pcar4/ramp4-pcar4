declare const __VLS_template: () => {
    __VLS_Slots: {
        header?: (props: {}) => any;
    } & {
        default?: (props: {
            close: () => boolean;
        }) => any;
    };
};
type __VLS_Slots = ReturnType<typeof __VLS_template>['__VLS_Slots'];
declare const __VLS_base: import('../../../vue/dist/vue.esm-bundler.js').DefineComponent<import('../../../vue/dist/vue.esm-bundler.js').ExtractPropTypes<{
    position: {
        type: StringConstructor;
        default: string;
    };
    popperOptions: {
        type: ObjectConstructor;
        default(): {};
    };
    tooltip: {
        type: StringConstructor;
    };
    tooltipPlacement: {
        type: StringConstructor;
        default: string;
    };
    tooltipPlacementAlt: {
        type: StringConstructor;
        default: string;
    };
    tooltipTheme: {
        type: StringConstructor;
        default: string;
    };
    tooltipAnimation: {
        type: StringConstructor;
        default: string;
    };
    triggerClass: {
        type: StringConstructor;
        default: string;
    };
    centered: {
        type: BooleanConstructor;
        default: boolean;
    };
    ariaLabel: {
        type: StringConstructor;
    };
}>, {}, {}, {}, {}, import('../../../vue/dist/vue.esm-bundler.js').ComponentOptionsMixin, import('../../../vue/dist/vue.esm-bundler.js').ComponentOptionsMixin, {}, string, import('../../../vue/dist/vue.esm-bundler.js').PublicProps, Readonly<import('../../../vue/dist/vue.esm-bundler.js').ExtractPropTypes<{
    position: {
        type: StringConstructor;
        default: string;
    };
    popperOptions: {
        type: ObjectConstructor;
        default(): {};
    };
    tooltip: {
        type: StringConstructor;
    };
    tooltipPlacement: {
        type: StringConstructor;
        default: string;
    };
    tooltipPlacementAlt: {
        type: StringConstructor;
        default: string;
    };
    tooltipTheme: {
        type: StringConstructor;
        default: string;
    };
    tooltipAnimation: {
        type: StringConstructor;
        default: string;
    };
    triggerClass: {
        type: StringConstructor;
        default: string;
    };
    centered: {
        type: BooleanConstructor;
        default: boolean;
    };
    ariaLabel: {
        type: StringConstructor;
    };
}>> & Readonly<{}>, {
    position: string;
    popperOptions: Record<string, any>;
    tooltipPlacement: string;
    tooltipPlacementAlt: string;
    tooltipTheme: string;
    tooltipAnimation: string;
    triggerClass: string;
    centered: boolean;
}, {}, {}, {}, string, import('../../../vue/dist/vue.esm-bundler.js').ComponentProvideOptions, true, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
