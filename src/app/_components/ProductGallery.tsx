"use client"
import React from 'react'
import Image from 'next/image'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination, A11y } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

interface MyGalleryPropsType {
  images: string[]
  alt: string
}

export default function ProductGallery({ images, alt }: MyGalleryPropsType) {
  if (images.length === 0) {
    return (
      <div className="flex h-96 items-center justify-center rounded-lg bg-gray-50 text-gray-400">
        No image
      </div>
    )
  }

  return (
    <Swiper
      modules={[Navigation, Pagination, A11y]}
      spaceBetween={0}
      slidesPerView={1}
      loop={images.length > 1}
      navigation={true}
      pagination={{
        clickable: true,
        bulletActiveClass: 'swiper-pagination-bullet-active',
        renderBullet: (index: number, className: string) => {
          const src = images[index].replace(/"/g, '%22')
          return `<span class="${className} thumb-bullet"><img src="${src}" alt="" class="h-full w-full object-cover" /></span>`
        },
      }}
      className="[&_.swiper-pagination]:static! [&_.swiper-pagination]:mt-4! [&_.swiper-pagination]:flex! [&_.swiper-pagination]:justify-center! [&_.swiper-pagination]:gap-2! [&_.thumb-bullet]:!m-0 [&_.thumb-bullet]:!h-16 [&_.thumb-bullet]:!w-16 [&_.thumb-bullet]:!overflow-hidden [&_.thumb-bullet]:!rounded-md [&_.thumb-bullet]:border-2 [&_.thumb-bullet]:border-transparent [&_.thumb-bullet]:!bg-transparent [&_.thumb-bullet]:!opacity-60 [&_.thumb-bullet.swiper-pagination-bullet-active]:!border-green-600 [&_.thumb-bullet.swiper-pagination-bullet-active]:!opacity-100 rounded-lg bg-white"
    >
      {images.map((src, index) => (
        <SwiperSlide key={`${src}-${index}`} className="relative! w-full! h-96!">
          <Image
            alt={alt}
            src={src}
            fill
            sizes="(min-width: 1024px) 25vw, 100vw"
            className="object-contain p-4"
            priority={index === 0}
          />
        </SwiperSlide>
      ))}
    </Swiper>
  )
}