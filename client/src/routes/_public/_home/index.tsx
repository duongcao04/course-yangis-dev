import { createFileRoute } from '@tanstack/react-router'
import { useQuery } from '@tanstack/react-query'
import { useForm } from '@tanstack/react-form'
import {
  Button,
  Input,
  Card,
  CardBody,
  CardFooter,
  Image,
  Skeleton
} from "@heroui/react";
import { Star, Search, Shield, Clock, Award } from 'lucide-react'
import HeroSection from './-sections/hero-section';

// --- 1. MOCK DATA (Same as before) ---
type Course = {
  id: string
  title: string
  instructor: string
  rating: number
  price: number
  image: string
}

const fetchCourses = async (): Promise<Course[]> => {
  await new Promise((r) => setTimeout(r, 800)) // Increased delay to show Skeleton
  return [
    { id: '1', title: 'Python for Data Science', instructor: 'Dr. Angela Yu', rating: 4.8, price: 1290000, image: 'https://placehold.co/600x400/2563eb/white?text=Python' },
    { id: '2', title: 'AWS Certified Solutions Architect', instructor: 'Stephane Maarek', rating: 4.7, price: 1490000, image: 'https://placehold.co/600x400/orange/white?text=AWS' },
    { id: '3', title: 'The Complete Web Developer 2026', instructor: 'Andrei Neagoie', rating: 4.9, price: 1190000, image: 'https://placehold.co/600x400/purple/white?text=Web+Dev' },
    { id: '4', title: 'Mastering NestJS & Microservices', instructor: 'Kamil Mysliwiec', rating: 5.0, price: 1990000, image: 'https://placehold.co/600x400/e0234e/white?text=NestJS' },
  ]
}

// --- 2. ROUTE DEFINITION ---
export const Route = createFileRoute('/_public/_home/')({
  component: Index,
})

// --- 3. MAIN COMPONENT ---
function Index() {
  const { data: courses, isLoading } = useQuery({
    queryKey: ['popularCourses'],
    queryFn: fetchCourses,
  })

  const form = useForm({
    defaultValues: { searchTerm: '' },
    onSubmit: async ({ value }) => {
      console.log('Searching for:', value.searchTerm)
    },
  })

  return (
    <div className="font-sans text-foreground">

      <HeroSection />

      {/* --- TRUST BADGES --- */}
      <section className="py-10 border-b border-divider">
        <div className="container mx-auto px-4 text-center">
          <p className="text-default-400 mb-6 text-sm font-semibold uppercase tracking-wider">
            Được tin dùng bởi các công ty hàng đầu
          </p>
          <div className="flex flex-wrap justify-center gap-8 grayscale opacity-60">
            <span className="text-xl font-bold text-default-600">VOLKSWAGEN</span>
            <span className="text-xl font-bold text-default-600">SAMSUNG</span>
            <span className="text-xl font-bold text-default-600">CISCO</span>
            <span className="text-xl font-bold text-default-600">VIMEO</span>
          </div>
        </div>
      </section>

      {/* --- POPULAR COURSES SECTION --- */}
      <section className="py-16 bg-content1">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-foreground mb-8">Các khóa học thịnh hành</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {isLoading
              ? [...Array(4)].map((_, i) => (
                <Card key={i} className="w-full space-y-5 p-4" radius="lg">
                  <Skeleton className="rounded-lg">
                    <div className="h-40 rounded-lg bg-default-300"></div>
                  </Skeleton>
                  <div className="space-y-3">
                    <Skeleton className="w-3/5 rounded-lg">
                      <div className="h-3 w-3/5 rounded-lg bg-default-200"></div>
                    </Skeleton>
                    <Skeleton className="w-4/5 rounded-lg">
                      <div className="h-3 w-4/5 rounded-lg bg-default-200"></div>
                    </Skeleton>
                  </div>
                </Card>
              ))
              : courses?.map((course) => (
                <Card
                  key={course.id}
                  isPressable
                  onPress={() => console.log('Navigate to', course.id)}
                  className="pb-2"
                >
                  <CardBody className="overflow-visible p-0">
                    <Image
                      shadow="sm"
                      radius="lg"
                      width="100%"
                      alt={course.title}
                      className="w-full object-cover h-[160px]"
                      src={course.image}
                    />
                  </CardBody>
                  <CardFooter className="flex flex-col items-start px-4 pt-4">
                    <h3 className="font-bold text-large line-clamp-2 text-left">{course.title}</h3>
                    <p className="text-tiny text-default-500">{course.instructor}</p>

                    <div className="flex items-center gap-1 mt-2">
                      <span className="text-sm font-bold text-warning-600">{course.rating}</span>
                      <div className="flex text-warning-400">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            size={14}
                            fill={i < Math.floor(course.rating) ? "currentColor" : "none"}
                            className={i >= Math.floor(course.rating) ? "text-default-200" : ""}
                          />
                        ))}
                      </div>
                    </div>

                    <div className="mt-2 font-bold text-large">
                      {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(course.price)}
                    </div>
                  </CardFooter>
                </Card>
              ))
            }
          </div>
        </div>
      </section>
    </div>
  )
}