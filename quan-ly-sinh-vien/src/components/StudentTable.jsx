import React, { Component } from 'react';
import { connect } from 'react-redux';
import { deleteStudent, editStudent, searchStudent } from '../redux/actions';

// Bỏ dấu tiếng Việt để gõ "nguyen" vẫn tìm được "Nguyễn"
const normalize = (s) =>
  s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toLowerCase().trim();

class StudentTable extends Component {
  handleDelete(sv) {
    if (window.confirm(`Xoá sinh viên ${sv.hoTen}?`)) this.props.deleteStudent(sv.maSV);
  }

  render() {
    const { students, keyword, editStudent, searchStudent } = this.props;
    const key = normalize(keyword);
    const result = students.filter((sv) =>
      [sv.maSV, sv.hoTen, sv.soDT, sv.email].some((v) => normalize(v).includes(key))
    );

    return (
      <section>
        <input
          type="search"
          className="form-control mb-3"
          placeholder="Tìm theo mã SV, họ tên, số điện thoại, email"
          aria-label="Tìm kiếm sinh viên"
          value={keyword}
          onChange={(e) => searchStudent(e.target.value)}
        />
        <div className="table-responsive">
          <table className="table align-middle">
            <thead className="table-dark">
              <tr>
                <th>Mã SV</th><th>Họ tên</th><th>Số điện thoại</th><th>Email</th><th>Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {result.map((sv) => (
                <tr key={sv.maSV}>
                  <td>{sv.maSV}</td>
                  <td>{sv.hoTen}</td>
                  <td>{sv.soDT}</td>
                  <td>{sv.email}</td>
                  <td className="text-nowrap">
                    <button className="btn btn-sm btn-warning me-2" onClick={() => editStudent(sv)}>Sửa</button>
                    <button className="btn btn-sm btn-danger" onClick={() => this.handleDelete(sv)}>Xoá</button>
                  </td>
                </tr>
              ))}
              {result.length === 0 && (
                <tr><td colSpan="5" className="text-center text-muted">Không tìm thấy sinh viên nào</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    );
  }
}

const mapState = (state) => ({ students: state.students, keyword: state.keyword });
export default connect(mapState, { deleteStudent, editStudent, searchStudent })(StudentTable);
