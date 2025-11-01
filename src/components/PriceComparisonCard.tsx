import { Card, Typography, Button } from 'antd'
import { LinkOutlined } from '@ant-design/icons'

const { Title } = Typography

interface Product {
    id: number
    name: string
    source: string
}

interface PriceComparisonCardProps {
    product: Product
    rank: number
}

export default function PriceComparisonCard({ product, rank }: PriceComparisonCardProps) {
    const handleClick = () => {
        if (product.source) {
            window.open(product.source, '_blank')
        }
    }

    return (
        <Card
            hoverable
            onClick={handleClick}
            style={{
                borderRadius: 16,
                cursor: 'pointer',
                marginBottom: 12,
                background: 'white',
                boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
                transition: 'all 0.3s',
                border: 'none'
            }}
            bodyStyle={{ padding: 16 }}
        >
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <div style={{
                    width: 40,
                    height: 40,
                    borderRadius: '50%',
                    background: 'linear-gradient(45deg, #a8e6cf, #7fcdcd)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    fontWeight: 600,
                    fontSize: 16,
                    flexShrink: 0
                }}>
                    {rank}
                </div>

                <div style={{ flex: 1 }}>
                    <Title level={5} style={{ margin: 0, fontSize: 16 }}>
                        {product.name}
                    </Title>
                </div>

                <Button
                    type="primary"
                    icon={<LinkOutlined />}
                    onClick={(e) => {
                        e.stopPropagation()
                        handleClick()
                    }}
                    style={{
                        borderRadius: 18,
                        background: 'linear-gradient(45deg, #a8e6cf, #7fcdcd)',
                        border: 'none',
                        fontWeight: 600
                    }}
                >
                    View
                </Button>
            </div>
        </Card>
    )
}
