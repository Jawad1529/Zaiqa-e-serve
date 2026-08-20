import { Button, Result } from 'antd'
import { useNavigate } from 'react-router-dom'

export default function NotFound() {
    const navigate = useNavigate()
    return (
        <div className="flex min-h-screen items-center justify-center bg-gray-50">
            <Result
                status="404"
                title="404"
                subTitle="Oops, this page is off the menu."
                extra={
                    <Button type="primary" onClick={() => navigate('/')}>
                        Back to Home
                    </Button>
                }
            />
        </div>
    )
}
