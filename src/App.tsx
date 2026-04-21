import {
  Alert,
  Button,
  Card,
  DatePicker,
  Flex,
  Input,
  Select,
  Space,
  Switch,
  Tag,
  Typography,
} from "antd";

const selectOptions = [
  { value: "beijing", label: "Beijing" },
  { value: "shanghai", label: "Shanghai" },
  { value: "hangzhou", label: "Hangzhou" },
];

export default function App() {
  return (
    <Flex vertical gap={16} className="page">
      <Typography.Text className="hint">按 Ctrl 看到 highlight</Typography.Text>

      <Flex gap={16} wrap="wrap">
        <Card title="Button" className="demo-card" data-ctrl-highlight="true">
          <Space>
            <Button type="primary" data-ctrl-highlight="true">
              Save
            </Button>
            <Button data-ctrl-highlight="true">Cancel</Button>
          </Space>
        </Card>

        <Card title="Input" className="demo-card" data-ctrl-highlight="true">
          <Space direction="vertical" style={{ width: "100%" }}>
            <Input placeholder="Title" data-ctrl-highlight="true" />
            <Input.TextArea
              rows={4}
              placeholder="Description"
              data-ctrl-highlight="true"
            />
          </Space>
        </Card>

        <Card title="Select" className="demo-card" data-ctrl-highlight="true">
          <Space direction="vertical" style={{ width: "100%" }}>
            <Select
              placeholder="Select city"
              options={selectOptions}
              data-ctrl-highlight="true"
            />
            <DatePicker style={{ width: "100%" }} data-ctrl-highlight="true" />
          </Space>
        </Card>

        <Card title="Status" className="demo-card" data-ctrl-highlight="true">
          <Space direction="vertical" size="middle">
            <Alert
              type="success"
              showIcon
              message="Build passed"
              data-ctrl-highlight="true"
            />
            <Space>
              <Tag color="gold" data-ctrl-highlight="true">
                Draft
              </Tag>
              <Switch defaultChecked data-ctrl-highlight="true" />
            </Space>
          </Space>
        </Card>
      </Flex>
    </Flex>
  );
}
