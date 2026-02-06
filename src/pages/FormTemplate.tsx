// ================== imports ================== //
import {
  Form,
  Input,
  Button,
  Select,
  DatePicker,
  Radio,
  Row,
  Col,
  Table,
  Checkbox, 
  Space,
  message,
  Modal
} from "antd";
import { useDispatch, useSelector, Provider } from "react-redux";
import { configureStore, createSlice } from "@reduxjs/toolkit";
import { v4 as uuid } from "uuid";
import { useTranslation } from "react-i18next";
import { useState } from "react";
import dayjs from "dayjs";


// ================== types ================== //
type Person = {
  id: string;
  firstname: string;
  lastname: string;
  birthday?: string; // เก็บเป็น string ใน store
  nationality?: string;
  gender?: "male" | "female" | "unsex";
  phonePrefix?: string;
  phoneNumber?: string;
};

// ================== localStorage ================== //
const STORAGE_KEY = "persons";

const load = (): Person[] =>
  JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");

const save = (data: Person[]) =>
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));

// ================== redux slice ================== //
const personSlice = createSlice({
  name: "person",
  initialState: load(),
  reducers: {
    add(state, action) {
      state.push(action.payload);
      save(state);
    },
    remove(state, action) {
      const idx = state.findIndex(p => p.id === action.payload);
      state.splice(idx, 1);
      save(state);
    },
    update(state, action) {
      const idx = state.findIndex(p => p.id === action.payload.id);
      if (idx !== -1) {
        state[idx] = action.payload;
        save(state);
      }
    },
  },
});

const store = configureStore({
  reducer: { person: personSlice.reducer },
});


// ================== form component ================== //
const { Option } = Select;

const PersonForm = ({ form, editing, setEditing }: any) => {
  const dispatch = useDispatch();
  const { t } = useTranslation();

 const onFinish = (v: any) => {
  if (editing) {
    dispatch(
      personSlice.actions.update({
        ...editing,
        ...v,
      })
    );
    Modal.success({
      title: t("updateSuccessTitle"),
      //content: "Your information has been updated successfully.",
    });

    setEditing(null);
  } else {
    dispatch(
      personSlice.actions.add({
        id: uuid(),
        ...v,
      })
    );
    Modal.success({
     title: t("submitSuccessTitle"),
    });
  }

  form.resetFields();
};


  return (
    <Form
      form={form}
      layout="horizontal"
      labelCol={{ span: 6 }}
      wrapperCol={{ span: 18 }}
      className="form-container"
      onFinish={onFinish}
    >
      {/* ===== title, firstname, lastname ===== */}
      <Row gutter={16}>
        <Col span={8}>
          <Form.Item label={t("labelTitle")} name="title" rules={[{ required: true }]}>
            <Select placeholder="Title">
              <Option value="mr">Mr.</Option>
              <Option value="mrs">Mrs.</Option>
              <Option value="ms">Ms.</Option>
            </Select>
          </Form.Item>
        </Col>

        <Col span={8}>
          <Form.Item
            label={t("labelFirstname")}
            name="firstname"
            rules={[{ required: true }]}
          >
            <Input />
          </Form.Item>
        </Col>

        <Col span={8}>
          <Form.Item
            label={t("labelLastname")}
            name="lastname"
            rules={[{ required: true }]}
          >
            <Input />
          </Form.Item>
        </Col>
      </Row>

      {/* ===== birthday,nationality ===== */}
      <Row gutter={16}>
        <Col span={8}>
          <Form.Item label={t("labelBirthday")} name="birthday" rules={[{ required: true }]}>
            <DatePicker style={{ width: "100%" }} />
          </Form.Item>
        </Col>

        <Col span={16}>
          <Form.Item label={t("labelNationality")} name="nationality" rules={[{ required: true }]}>
            <Select placeholder="Please Select">
              <Option value="thai">Thai</Option>
              <Option value="japanese">Japanese</Option>
              <Option value="american">American</Option>
            </Select>
          </Form.Item>
        </Col>
      </Row>

      {/* ===== Citizen ID ===== */}
      <Row>
        <Col span={12}>
          <Form.Item label={t("labelCitizenId")}>
            <Row gutter={8}>
              <Col flex="1">
                <Form.Item name={["citizenId", 0]} noStyle>
                  <Input />
                </Form.Item>
              </Col>
              <Col flex="1">
                <Form.Item name={["citizenId", 1]} noStyle>
                  <Input />
                </Form.Item>
              </Col>
              <Col flex="1">
                <Form.Item name={["citizenId", 2]} noStyle>
                  <Input />
                </Form.Item>
              </Col>
              <Col flex="1">
                <Form.Item name={["citizenId", 3]} noStyle>
                  <Input />
                </Form.Item>
              </Col>
              <Col flex="1">
                <Form.Item name={["citizenId", 4]} noStyle>
                  <Input />
                </Form.Item>
              </Col>
            </Row>
          </Form.Item>
        </Col>
      </Row>

      {/* ===== Gender ===== */}
      <Row>
        <Col span={12}>
          <Form.Item label={t("labelGender")} name="gender" rules={[{ required: true }]}>
            <Radio.Group>
              <Radio value="male">{t("genderMale")}</Radio>
              <Radio value="female">{t("genderFemale")}</Radio>
              <Radio value="unsex">{t("genderUnsex")}</Radio>
            </Radio.Group>
          </Form.Item>
        </Col>
      </Row>

      {/* ===== Mobile Phone ===== */}
      <Row>
        <Col span={12}>
          <Form.Item label={t("labelMobilePhone")} required>
            <Row gutter={8}>
              {/* Prefix */}
              <Col span={6}>
                <Form.Item
                  name="phonePrefix"
                  noStyle
                  rules={[{ required: true }]}
                >
                  <Select placeholder="+66">
                    <Option value="+66">+66</Option>
                    <Option value="+81">+81</Option>
                  </Select>
                </Form.Item>
              </Col>

              {/* Number */}
              <Col span={18}>
                <Form.Item
                  name="phoneNumber"
                  noStyle
                  rules={[{ required: true }]}
                >
                  <Input placeholder="Mobile number" />
                </Form.Item>
              </Col>
            </Row>
          </Form.Item>
        </Col>
      </Row>

      {/* ===== Passport ===== */}
      <Row>
        <Col span={12}>
          <Form.Item label={t("labelPassport")} name="passport">
            <Input />
          </Form.Item>
        </Col>
      </Row>

      {/* ===== Salary + Buttons ===== */}
      <Row justify="space-between" align="middle">
        <Col span={12}>
          <Form.Item label={t("labelSalary")} name="salary" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
        </Col>

        <Col>
          <Button style={{ marginRight: 8 }} onClick={() => form.resetFields()}>
             {t("btnReset")}
          </Button>
          <Button type="primary" htmlType="submit">
            {editing ? t("btnUpdate") : t("btnSubmit")}
          </Button>

        </Col>
      </Row>
    </Form>
  );
};


// ================== table component ================== //
const PersonTable = ({ form, setEditing }: any) => {
  const { t } = useTranslation();
  const data = useSelector((s: { person: Person[] }) => s.person);
  const dispatch = useDispatch();

  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);

  const allKeys = data.map((d) => d.id);

  const rowSelection = {
    selectedRowKeys,
    onChange: (keys: React.Key[]) => {
      setSelectedRowKeys(keys);
    },
  };

  const onSelectAllChange = (e: any) => {
    setSelectedRowKeys(e.target.checked ? allKeys : []);
  };

  const deleteSelected = () => {
    selectedRowKeys.forEach((id) => {
      dispatch(personSlice.actions.remove(id));
    });
    setSelectedRowKeys([]);
  };

  return (
    <div className="table-wrapper">
      {/* ===== Action bar ===== */}
      <Space style={{ marginBottom: 16 }}>
        <Checkbox
          indeterminate={
            selectedRowKeys.length > 0 &&
            selectedRowKeys.length < data.length
          }
          checked={
            data.length > 0 &&
            selectedRowKeys.length === data.length
          }
          onChange={onSelectAllChange}
        >
          {t("textSelectAll")}
        </Checkbox>

        <Button
          danger
          disabled={selectedRowKeys.length === 0}
          onClick={deleteSelected}
        >
          {t("btnDeleteSelected")}
        </Button>
      </Space>

      <Table
        rowKey="id"
        dataSource={data}
        rowSelection={rowSelection}
        columns={[
          {
            title: t("colName"),
            render: (_, r) =>
              `${r.firstname || ""} ${r.lastname || ""}`,
          },
          {
            title: t("colGender"),
            dataIndex: "gender",
            render: (v) =>
              v ? v.charAt(0).toUpperCase() + v.slice(1) : "-",
          },
          {
            title: t("colNationality"),
            dataIndex: "nationality",
            render: (v) => v || "-",
          },
          {
            title: t("colMobilePhone"),
            render: (_, r) =>
              r.phonePrefix || r.phoneNumber
                ? `${r.phonePrefix || ""}${r.phoneNumber || ""}`
                : "-",
          },
          {
            title: t("colManage"),
            render: (_, r) => (
              <Space>
                <Button
                  onClick={() => {
                    setEditing(r);
                    form.setFieldsValue({
                      ...r,
                      birthday: r.birthday ? dayjs(r.birthday) : null,
                    });
                  }}
                >
                  {t("btnEdit")}
                </Button>
                <Button
                  danger
                  onClick={() => {
                    dispatch(personSlice.actions.remove(r.id));
                    Modal.success({
                      title: t("deleteSuccessTitle"),
                      content: t("deleteSuccessContent"),
                    });
                  }}
                >
                    {t("btnDelete")}
                </Button>
              </Space>
            ),
          },
        ]}
        pagination={{ pageSize: 5 }}
      />
    </div>
  );
};



// ================== page ================== //
const FormPage = () => {
  const [form] = Form.useForm();
  const [editing, setEditing] = useState<Person | null>(null);
  const { t } = useTranslation();
  
  return (
    <>
      <div className="page-title">{t("formTitle")}</div>
      <PersonForm 
        form={form}
        editing={editing}
        setEditing={setEditing}
      />
      <PersonTable 
        form={form}
        setEditing={setEditing}
      />
    </>
  );
};

// ================== export ================== //
export default function FormTemplate() {
  return (
    <Provider store={store}>
      <FormPage />
    </Provider>
  );
}
