import { PanelInstance } from '../../api';
import { PropType } from '../../../vue/dist/vue.esm-bundler.js';
declare const __VLS_template: () => {
    __VLS_Slots: {
        header?: (props: {}) => any;
    } & {
        controls?: (props: {}) => any;
    } & {
        content?: (props: {}) => any;
    } & {
        footer?: (props: {}) => any;
    };
    __VLS_TemplateRefs: {
        el: HTMLDivElement;
    } & {
        contentEl: HTMLDivElement;
    };
};
type __VLS_Slots = ReturnType<typeof __VLS_template>['__VLS_Slots'];
declare const __VLS_base: import('../../../vue/dist/vue.esm-bundler.js').DefineComponent<import('../../../vue/dist/vue.esm-bundler.js').ExtractPropTypes<{
    header: {
        type: BooleanConstructor;
        default: boolean;
    };
    content: {
        type: BooleanConstructor;
        default: boolean;
    };
    footer: {
        type: BooleanConstructor;
        default: boolean;
    };
    panel: {
        type: PropType<PanelInstance>;
        required: true;
    };
    screenId: {
        type: StringConstructor;
        required: false;
    };
}>, {
    el: Readonly<import('../../../vue/dist/vue.esm-bundler.js').ShallowRef<HTMLDivElement | null, HTMLDivElement | null>>;
}, {}, {}, {}, import('../../../vue/dist/vue.esm-bundler.js').ComponentOptionsMixin, import('../../../vue/dist/vue.esm-bundler.js').ComponentOptionsMixin, {}, string, import('../../../vue/dist/vue.esm-bundler.js').PublicProps, Readonly<import('../../../vue/dist/vue.esm-bundler.js').ExtractPropTypes<{
    header: {
        type: BooleanConstructor;
        default: boolean;
    };
    content: {
        type: BooleanConstructor;
        default: boolean;
    };
    footer: {
        type: BooleanConstructor;
        default: boolean;
    };
    panel: {
        type: PropType<PanelInstance>;
        required: true;
    };
    screenId: {
        type: StringConstructor;
        required: false;
    };
}>> & Readonly<{}>, {
    content: boolean;
    footer: boolean;
    header: boolean;
}, {}, {}, {}, string, import('../../../vue/dist/vue.esm-bundler.js').ComponentProvideOptions, true, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
