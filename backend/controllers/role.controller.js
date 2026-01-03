const roleModel = require("../models/role.model");

exports.getRoles = async (req, res) => {
  try {
    const roles = await roleModel.getAllRoles();
    res.json(roles);
  } catch (error) {
    res.status(500).json({ error: "Lấy danh sách role thất bại" });
  }
};

exports.getRole = async (req, res) => {
  try {
    const role = await roleModel.getRoleById(req.params.id);
    res.json(role);
  } catch (error) {
    res.status(404).json({ error: error.message });
  }
};

exports.createRole = async (req, res) => {
  try {
    const role = await roleModel.createRole(req.body.name);
    res.status(201).json(role);
  } catch (error) {
    res.status(400).json({ error: "Tạo mới role thất bại" });
  }
};

exports.updateRole = async (req, res) => {
  try {
    const updated = await roleModel.updateRole(req.params.id, req.body.name);
    if (!updated) {
      return res.status(404).json({ error: "Không tìm thấy role" });
    }
    res.json(updated);
  } catch (error) {
    res.status(400).json({ error: "Cập nhật role thất bại" });
  }
};

exports.deleteRole = async (req, res) => {
  try {
    const deleted = await roleModel.deleteRole(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: "Không tìm thấy role cần xóa hoặc không thể xóa" });
    }
    res.json({ message: "Xóa role thành công", role: deleted });
  } catch (error) {
    res.status(500).json({ error: "Xóa role thất bại" });
  }
};

exports.getRoleByUserId = async (req, res) => {
  try {
    const { userId } = req.params;
    const roleName = await roleModel.getRoleNameByUserId(userId);
    if (!roleName) {
      return res.status(404).json({ message: "Không tìm thấy role của người dùng" });
    }
    res.json({ role: roleName });
  } catch (error) {
    res.status(500).json({ error: "Lỗi khi tìm role của người dùng" });
  }
};
