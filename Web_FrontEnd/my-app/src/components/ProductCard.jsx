import { Card, Typography, Tag } from "antd";

const { Title, Text } = Typography;

function ProductCard({ book }) {
  return (
    <Card
      hoverable
      style={{ width: 260, borderRadius: 12 }}
      cover={
        <img
          alt={book.tieuDe}
          src={book.anhBiaUrl}
          style={{ height: 300, objectFit: "cover" }}
        />
      }
    >
      <Title level={5} ellipsis>
        {book.tieuDe}
      </Title>

      <Text strong>Tác giả:</Text> <Text>{book.tacGia}</Text>
      <br />

      <Text strong>Năm:</Text> <Text>{book.namXuatBan}</Text>
      <br />

      <Text strong>Ngôn ngữ:</Text> <Text>{book.ngonNgu}</Text>
      <br />

      <div style={{ marginTop: 8 }}>
        <Tag color="blue">{book.theLoai}</Tag>
      </div>
    </Card>
  );
}

export default ProductCard;