import {
	Search,
	User,
	PlayCircle,
	Monitor,
	Award,
	Clock,
	Shield,
} from 'lucide-react'
import OceanWaves from '../../../../components/ui/ocean-waves'
import { Card, CardBody } from '@heroui/react'

type Props = {}

{/* --- HERO SECTION --- */ }
export default function HeroSection({ }: Props) {
	return (
		<section className="relative pt-10 pb-20 lg:pt-16 lg:pb-28">
			<section className="bg-primary text-white pt-16 pb-40 relative overflow-hidden">
				{/* Decorative Circles (Giả lập hiệu ứng nền) */}
				<div className="absolute top-0 right-0 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
				<div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-600/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>

				<div className="container mx-auto px-4 text-center relative z-10">
					<h1 className="text-4xl md:text-6xl font-bold mb-6 leading-[1.4] font-gilroy">
						Share Tài Liệu - Đón Đầu Xu Hướng Với <br />
						<span className="text-transparent bg-clip-text bg-linear-to-r from-green-400 to-blue-500">
							Kho Tàng Kiến Thức
						</span>
					</h1>

					<p className="text-gray-300 max-w-2xl mx-auto mb-10 text-lg">
						Khóa Học Đầy Đủ Video Và Tài Liệu, Uy Tín Hàng Đầu, Giá Bán Ưu Đãi
						Tốt Nhất Thị Trường
					</p>

					<div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
						<button className="bg-linear-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 rounded-full font-bold text-lg shadow-lg shadow-purple-900/50 transition-all transform hover:scale-105">
							Đăng ký tài khoản miễn phí
						</button>
						<button className="bg-transparent border border-gray-500 hover:bg-white/10 text-white px-8 py-4 rounded-full font-bold text-lg transition-all flex items-center gap-2">
							<Search className="w-5 h-5" /> Tìm kiếm khóa học
						</button>
					</div>

					<div className="flex flex-wrap justify-center gap-8 text-sm text-gray-400">
						<div className="flex items-center gap-2">
							<User className="w-4 h-4" /> 5000 thành viên đã tham gia
						</div>
						<div className="flex items-center gap-2">
							<PlayCircle className="w-4 h-4" /> Hơn 1500 khóa học mới
						</div>
						<div className="flex items-center gap-2">
							<Monitor className="w-4 h-4" /> Học mọi lúc mọi nơi
						</div>
					</div>
				</div>
				<FloatingFutures />
			</section>
			<div className="pt-30">
				<OceanWaves />
			</div>
		</section>
	)
}

function FloatingFutures() {
	return (
		<div className="container mx-auto px-4 -mt-10 lg:-mt-16 relative z-20">
			<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
				<FeatureCard
					icon={<Clock className="w-6 h-6 text-primary" />}
					title="Học theo tốc độ riêng"
					desc="Truy cập trọn đời vào các khóa học chất lượng cao."
				/>
				<FeatureCard
					icon={<Award className="w-6 h-6 text-warning" />}
					title="Chứng chỉ uy tín"
					desc="Nhận chứng chỉ hoàn thành để nâng cao hồ sơ."
				/>
				<FeatureCard
					icon={<Shield className="w-6 h-6 text-success" />}
					title="Thanh toán an toàn"
					desc="Bảo mật tuyệt đối thông tin thanh toán của bạn."
				/>
			</div>
		</div>
	)
}

// --- Helper Components ---
function FeatureCard({
	icon,
	title,
	desc,
}: {
	icon: any
	title: string
	desc: string
}) {
	return (
		<Card className="p-4 border-none shadow-medium hover:-translate-y-1 transition-transform">
			<CardBody className="flex flex-row gap-4 items-start overflow-hidden">
				<div className="p-3 bg-default-100 rounded-medium min-w-fit">
					{icon}
				</div>
				<div>
					<h4 className="font-bold text-large">{title}</h4>
					<p className="text-small text-default-500 mt-1">{desc}</p>
				</div>
			</CardBody>
		</Card>
	)
}
