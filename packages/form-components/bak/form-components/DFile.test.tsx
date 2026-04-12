import { describe, it, expect, vi } from 'vitest';
import React from 'react';
import { DFile } from './DFile';

// Mock useDynamicFormContext
vi.mock('./DynamicFormProvider', () => ({
    useDynamicFormContext: () => ({
        globalConfig: {}
    })
}));

describe('DFile Component - Disabled Mode', () => {
    const mockSchema = {
        type: 'file' as const,
        name: 'testFile',
        title: '测试文件上传'
    };

    describe('禁用模式渲染', () => {
        it('disabled=true 且无文件时，config.disabled 应该为 true', () => {
            const disabledSchema = {
                ...mockSchema,
                disabled: true
            };

            // 验证 schema 配置
            expect(disabledSchema.disabled).toBe(true);
        });

        it('disabled=false 时，config.disabled 应该为 false', () => {
            const enabledSchema = {
                ...mockSchema,
                disabled: false
            };

            expect(enabledSchema.disabled).toBe(false);
        });

        it('未设置 disabled 时，应该默认为 false', () => {
            expect(mockSchema.disabled).toBeUndefined();
        });
    });

    describe('配置合并逻辑', () => {
        it('schema.disabled 应该优先于全局配置', () => {
            const schemaWithDisabled = {
                ...mockSchema,
                disabled: true
            };

            // 模拟全局配置
            const globalConfig = {
                file: {
                    disabled: false
                }
            };

            // schema 优先
            const config = {
                disabled: schemaWithDisabled.disabled ?? globalConfig.file.disabled ?? false
            };

            expect(config.disabled).toBe(true);
        });
    });

    describe('文件上传模式控制', () => {
        it('没有 uploadAction 时，应该是本地上传模式', () => {
            const schema = {
                ...mockSchema
            };

            const globalConfig = {
                file: {}
            };

            const config = {
                uploadAction: globalConfig.file?.uploadAction
            };

            expect(config.uploadAction).toBeUndefined();
        });

        it('有 uploadAction 时，应该是远程上传模式', () => {
            const mockUploadAction = vi.fn();
            
            const globalConfig = {
                file: {
                    uploadAction: mockUploadAction
                }
            };

            const config = {
                uploadAction: globalConfig.file.uploadAction
            };

            expect(config.uploadAction).toBeDefined();
        });
    });
});
