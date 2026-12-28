import Link from 'next/link';
export default function ProductSinglePage() {
  return (
    <>
<section className="home-slider owl-carousel">

      <div className="slider-item" style={{ backgroundImage: "url('/images/bg_3.jpg')" }} data-stellar-background-ratio="0.5">
      	<div className="overlay"></div>
        <div className="container">
          <div className="row slider-text justify-content-center align-items-center">

            <div className="col-md-7 col-sm-12 text-center ftco-animate">
            	<h1 className="mb-3 mt-5 bread">Product Detail</h1>
	            <p className="breadcrumbs"><span className="mr-2"><Link href="/">Home</Link></span> <span>Product Detail</span></p>
            </div>

          </div>
        </div>
      </div>
    </section>

    <section className="ftco-section">
    	<div className="container">
    		<div className="row">
    			<div className="col-lg-6 mb-5 ftco-animate">
    				<a href="/images/menu-2.jpg" className="image-popup"><img src="/images/menu-2.jpg" className="img-fluid" alt="Eaz Nexora Template" /></a>
    			</div>
    			<div className="col-lg-6 product-details pl-md-5 ftco-animate">
    				<h3>Creamy Latte Coffee</h3>
    				<p className="price"><span>$4.90</span></p>
    				<p>A small river named Duden flows by their place and supplies it with the necessary regelialia. It is a paradisematic country, in which roasted parts of sentences fly into your mouth.</p>
    				<p>On her way she met a copy. The copy warned the Little Blind Text, that where it came from it would have been rewritten a thousand times and everything that was left from its origin would be the word "and" and the Little Blind Text should turn around and return to its own, safe country. But nothing the copy said could convince her and so it didn’t take long until a few insidious Copy Writers ambushed her, made her drunk with Longe and Parole and dragged her into their agency, where they abused her for their.
						</p>
						<div className="row mt-4">
							<div className="col-md-6">
								<div className="form-group d-flex">
		              <div className="select-wrap">
	                  <div className="icon"><span className="fa-solid fa-chevron-down"></span></div>
	                  <select name="" id="" className="form-control">
	                  	<option value="">Small</option>
	                    <option value="">Medium</option>
	                    <option value="">Large</option>
	                    <option value="">Extra Large</option>
	                  </select>
	                </div>
		            </div>
							</div>
							<div className="w-100"></div>
							<div className="input-group col-md-6 d-flex mb-3">
	             	<span className="input-group-btn mr-2">
	                	<button type="button" className="quantity-left-minus btn" data-type="minus" data-field="">
	                   <i className="fa-solid fa-minus"></i>
	                	</button>
	            		</span>
	             	<input type="text" id="quantity" name="quantity" className="form-control input-number" defaultValue="1" min="1" max="100" />
	             	<span className="input-group-btn ml-2">
	                	<button type="button" className="quantity-right-plus btn" data-type="plus" data-field="">
	                     <i className="fa-solid fa-plus"></i>
	                 </button>
	             	</span>
	          	</div>
          	</div>
          	<p><Link href="/cart" className="btn btn-primary py-3 px-5">Add to Cart</Link></p>
    			</div>
    		</div>
    	</div>
    </section>

    <section className="ftco-section">
    	<div className="container">
    		<div className="row justify-content-center mb-5 pb-3">
          <div className="col-md-7 heading-section ftco-animate text-center">
          	<span className="subheading">Discover</span>
            <h2 className="mb-4">Related products</h2>
            <p>Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.</p>
          </div>
        </div>
        <div className="row">
        	<div className="col-md-3">
        		<div className="menu-entry">
    					<a href="#" className="img" style={{ backgroundImage: "url('/images/menu-1.jpg')" }}></a>
    					<div className="text text-center pt-4">
    						<h3><a href="#">Coffee Capuccino</a></h3>
    						<p>A small river named Duden flows by their place and supplies</p>
    						<p className="price"><span>$5.90</span></p>
    						<p><a href="#" className="btn btn-primary btn-outline-primary">Add to Cart</a></p>
    					</div>
    				</div>
        	</div>
        	<div className="col-md-3">
        		<div className="menu-entry">
    					<a href="#" className="img" style={{ backgroundImage: "url('/images/menu-2.jpg')" }}></a>
    					<div className="text text-center pt-4">
    						<h3><a href="#">Coffee Capuccino</a></h3>
    						<p>A small river named Duden flows by their place and supplies</p>
    						<p className="price"><span>$5.90</span></p>
    						<p><a href="#" className="btn btn-primary btn-outline-primary">Add to Cart</a></p>
    					</div>
    				</div>
        	</div>
        	<div className="col-md-3">
        		<div className="menu-entry">
    					<a href="#" className="img" style={{ backgroundImage: "url('/images/menu-3.jpg')" }}></a>
    					<div className="text text-center pt-4">
    						<h3><a href="#">Coffee Capuccino</a></h3>
    						<p>A small river named Duden flows by their place and supplies</p>
    						<p className="price"><span>$5.90</span></p>
    						<p><a href="#" className="btn btn-primary btn-outline-primary">Add to Cart</a></p>
    					</div>
    				</div>
        	</div>
        	<div className="col-md-3">
        		<div className="menu-entry">
    					<a href="#" className="img" style={{ backgroundImage: "url('/images/menu-4.jpg')" }}></a>
    					<div className="text text-center pt-4">
    						<h3><a href="#">Coffee Capuccino</a></h3>
    						<p>A small river named Duden flows by their place and supplies</p>
    						<p className="price"><span>$5.90</span></p>
    						<p><a href="#" className="btn btn-primary btn-outline-primary">Add to Cart</a></p>
    					</div>
    				</div>
        	</div>
        </div>
    	</div>
    </section>
    </>
  );
}
