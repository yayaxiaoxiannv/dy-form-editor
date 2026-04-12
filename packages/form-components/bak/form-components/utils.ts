/**
 * Portal 锚点工具函数
 * 为浮层组件提供局部挂载点,解决 CSS 作用域丢失和 position: fixed 包含块降级问题
 */

/**
 * 获取表单 Portal 容器元素
 * 优先查找 #dyn-form-portal-root,找不到则降级到 document.body
 * 
 * @returns 挂载容器元素
 */
export function getFormPortalContainer(): HTMLElement {
  const container = document.getElementById('dyn-form-portal-root');
  return container || document.body;
}
