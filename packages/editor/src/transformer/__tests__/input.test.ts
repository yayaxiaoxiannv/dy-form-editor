import { describe, it, expect } from 'vitest';
import { transformSchemaToDSL } from '../schema2dsl';

describe('BusinessInput Transformation', () => {
  it('should transform basic text input schema correctly', () => {
    const mockSchema = {
      type: 'object',
      properties: {
        username: {
          title: 'User Name',
          'x-component': 'BusinessInput',
          'x-component-props': {
            placeholder: 'Enter your name',
            span: 12,
            prefix: 'User:',
          },
        },
      },
    };

    const dsl = transformSchemaToDSL(mockSchema);

    expect(dsl).toHaveLength(1);
    expect(dsl[0]).toMatchObject({
      type: 'text',
      name: 'username',
      title: 'User Name',
      placeholder: 'Enter your name',
      span: 12,
      prefix: 'User:',
      layout: 'vertical', // Default value
      disabled: false,    // Default value
      hidden: false,      // Default value
    });
  });

  it('should handle nested structures with FormBlock', () => {
      const mockSchema = {
          type: 'object',
          properties: {
              block1: {
                  'x-component': 'FormBlock',
                  title: 'Personal Info',
                  'x-component-props': {
                      span: 24
                  },
                  properties: {
                      firstName: {
                          'x-component': 'BusinessInput',
                          title: 'First Name',
                          'x-component-props': {
                              span: 12
                          }
                      }
                  }
              }
          }
      };

      const dsl = transformSchemaToDSL(mockSchema);

      expect(dsl).toHaveLength(1);
      const block = dsl[0] as any;
      expect(block.type).toBe('formBlock');
      expect(block.children).toHaveLength(1);
      expect(block.children[0]).toMatchObject({
          type: 'text',
          name: 'firstName',
          title: 'First Name',
          span: 12
      });
  });
});
