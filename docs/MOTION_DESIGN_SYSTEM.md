# 动效系统说明 (MOTION_DESIGN_SYSTEM)

- **渐进增强**：所有核心文字、价格、优惠码与链接直接输出至静态 HTML，不依赖 JS 渲染。
- **性能优化**：`OrbitImages` 使用 `IntersectionObserver` 在离开视口时自动暂停 `requestAnimationFrame`，并完整响应 `prefers-reduced-motion: reduce`。
- **组件分布**：首页集成 `OrbitImages`、`ScrollVelocity`、`SplitText`、`ScrollStack`；全局导航采用 `FlowingMenu`；商业 CTA 按钮采用 `Magnet`。
