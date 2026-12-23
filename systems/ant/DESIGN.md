# Ant Design

Use this guide alone for a structured web application. Begin with the record being edited, the filters used to find it and the next action the user can take.

## Layout and spacing

Use an 8px layout unit and 24 equal columns. A side-navigation shell keeps navigation stable while the workspace stretches. A top-navigation shell can center the content between responsive margins. Treat 1440px as an example design canvas. Keep the live product usable on smaller and wider screens.

- For forms, one full row spans 24. Two equal fields span 12 each and three equal filters span 8 each. A main area and inspector can use 16 and 8. Set gutters explicitly and let the column widths flex.
- Ant's standard responsive keys begin at 576px for sm, 768px for md, 992px for lg, 1200px for xl and 1600px for xxl. Use xs below sm. Versions from 6.3 also support xxxl from 1920px. Honor theme overrides in the installed version.
- Use a single reading order. Collapse secondary navigation before squeezing a form or obscuring its labels. Let tables scroll in their own area when the fields must remain comparable.

## Visual language

Use the system UI font and a compact 14px body with a 22px line height as a starting point. Keep control heights consistent across each row. Use clear labels, fine borders, restrained corner rounding and lightly differentiated table headers. Give the primary action local emphasis and keep destructive commands separate. For existing Ant projects use the configured theme and semantic tokens rather than redefining the palette.

## Example implementation

For an orders page, put filters and the search action before the results. Keep pagination, sort and filters synchronized. Open an inspector for a quick edit and a separate page for a longer workflow. In an existing Ant React app, the following fragment assumes the components, handlers and data are already in scope.

```jsx
<Form layout="vertical" onFinish={onSearch}>
  <Row gutter={[16, 8]} align="bottom">
    <Col xs={24} md={12} lg={10}>
      <Form.Item name="customer" label="Customer"><Input allowClear /></Form.Item>
    </Col>
    <Col xs={24} md={12} lg={8}>
      <Form.Item name="status" label="Status"><Select options={statuses} allowClear /></Form.Item>
    </Col>
    <Col xs={24} lg={6}>
      <Form.Item><Button type="primary" htmlType="submit">Search</Button></Form.Item>
    </Col>
  </Row>
</Form>
```

For other stacks translate these proportions into CSS Grid and labeled native fields.

## Acceptance check

Check the 24-column totals including offsets, long validation messages, keyboard submission and focus restoration after closing a drawer. Preserve user input after failure. Make filtered empty results reversible with a clear action.

## Sources

[Layout from the post](https://ant.design/docs/spec/layout/) · [Grid component](https://ant.design/components/grid/) · [Type](https://ant.design/docs/spec/font/) · [Theming](https://ant.design/docs/react/customize-theme/)

Independent implementation guide. The form is an original example.
