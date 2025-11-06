'use client';

export default function LocationSection() {
  return (
    <section id="location-section" className="py-16 bg-bluePrimary text-bluePrimary-foreground">
      <div className="container mx-auto px-5 md:px-8 text-center space-y-8">
        <h2 className="text-3xl md:text-4xl font-bold">
          오시는 길
        </h2>
        <p className="text-lg leading-relaxed max-w-2xl mx-auto">
          저희 학원은 여러분이 쉽게 찾아오실 수 있는 곳에 위치해 있습니다. 
          대중교통을 이용하시거나 자가용을 이용하셔도 편리합니다.
        </p>
        <div className="aspect-w-16 aspect-h-9 w-full max-w-4xl mx-auto rounded-lg shadow-lg overflow-hidden">
          {/* Replace with an actual map embed like Google Maps or Naver Map if desired */}
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3162.77123456789!2d126.97801841530962!3d37.56653587979622!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x357ca2f45f9a5f7f%3A0x4a7e9b0b1c0e8a7!2sSeoul%20City%20Hall!5e0!3m2!1sen!2skr!4v1645432109876!5m2!1sen!2skr"
            width="100%"
            height="450"
            style={{ border: 0 }}
            allowFullScreen={false}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Academy Location Map"
          ></iframe>
        </div>
        <p className="text-lg leading-relaxed">
          주소: 경기도 수원시 팔달구 인계동 (가상 주소)
          <br />
          전화: 02-1234-5678
        </p>
      </div>
    </section>
  );
}
