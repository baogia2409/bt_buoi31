import React, { Component } from 'react';
import { connect } from 'react-redux';
import { addStudent, updateStudent, cancelEdit } from '../redux/actions';

const FIELDS = [
  { name: 'maSV', label: 'Mã SV' },
  { name: 'hoTen', label: 'Họ tên' },
  { name: 'soDT', label: 'Số điện thoại' },
  { name: 'email', label: 'Email' },
];
const EMPTY = { maSV: '', hoTen: '', soDT: '', email: '' };

class StudentForm extends Component {
  state = { values: EMPTY, errors: {} };

  // Lifecycle: khi bấm Sửa (hoặc huỷ / cập nhật xong) thì đồng bộ dữ liệu vào form
  componentDidUpdate(prevProps) {
    if (prevProps.editing !== this.props.editing) {
      this.setState({ values: this.props.editing ? { ...this.props.editing } : EMPTY, errors: {} });
    }
  }

  validate(name, raw) {
    const value = raw.trim();
    if (!value) return 'Không được để trống';
    switch (name) {
      case 'maSV':
        if (!/^\d+$/.test(value)) return 'Mã SV chỉ gồm chữ số';
        if (!this.props.editing && this.props.students.some((sv) => sv.maSV === value))
          return 'Mã SV đã tồn tại';
        return '';
      case 'hoTen':
        return /^[\p{L}\p{M}\s]+$/u.test(value) ? '' : 'Họ tên chỉ gồm chữ cái';
      case 'soDT':
        return /^0\d{9,11}$/.test(value) ? '' : 'Số điện thoại bắt đầu bằng 0, dài 10–12 số';
      case 'email':
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? '' : 'Email không đúng định dạng';
      default:
        return '';
    }
  }

  handleChange = (e) => {
    const { name, value } = e.target;
    this.setState((s) => ({
      values: { ...s.values, [name]: value },
      errors: { ...s.errors, [name]: this.validate(name, value) },
    }));
  };

  handleSubmit = (e) => {
    e.preventDefault();
    const errors = {};
    const student = {};
    FIELDS.forEach(({ name }) => {
      student[name] = this.state.values[name].trim();
      errors[name] = this.validate(name, student[name]);
    });
    if (Object.values(errors).some(Boolean)) return this.setState({ errors });

    if (this.props.editing) {
      this.props.updateStudent(student);
    } else {
      this.props.addStudent(student);
      this.setState({ values: EMPTY, errors: {} });
    }
  };

  render() {
    const { values, errors } = this.state;
    const { editing, cancelEdit } = this.props;
    return (
      <form onSubmit={this.handleSubmit} noValidate className="mb-3">
        <h2 className="h4 bg-dark text-white p-3">Thông tin sinh viên</h2>
        <div className="row g-3">
          {FIELDS.map(({ name, label }) => (
            <div className="col-md-6" key={name}>
              <label className="form-label" htmlFor={name}>{label}</label>
              <input
                id={name}
                name={name}
                value={values[name]}
                onChange={this.handleChange}
                onBlur={this.handleChange}
                disabled={name === 'maSV' && !!editing}
                className={`form-control ${errors[name] ? 'is-invalid' : ''}`}
              />
              <div className="invalid-feedback">{errors[name]}</div>
            </div>
          ))}
        </div>
        <div className="mt-3 d-flex gap-2">
          {editing ? (
            <>
              <button type="submit" className="btn btn-primary">Cập nhật</button>
              <button type="button" className="btn btn-secondary" onClick={cancelEdit}>Huỷ</button>
            </>
          ) : (
            <button type="submit" className="btn btn-success">Thêm sinh viên</button>
          )}
        </div>
      </form>
    );
  }
}

const mapState = (state) => ({ students: state.students, editing: state.editing });
export default connect(mapState, { addStudent, updateStudent, cancelEdit })(StudentForm);
