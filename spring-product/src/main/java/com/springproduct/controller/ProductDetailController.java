package com.springproduct.controller;

import com.springproduct.model.Product;
import com.springproduct.model.ProductDetail;
import com.springproduct.service.ProductDetailService;
import com.springproduct.service.ProductService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/product_detail")
public class ProductDetailController {

    @Autowired
    private ProductDetailService productDetailService;

    @GetMapping
    public List<ProductDetail> getAllProductDetails() {
        return productDetailService.getAllProductDetails();
    }

    @GetMapping("/{id}")
    public ProductDetail productDetailById(@PathVariable Long id) {
        return productDetailService.getProductDetail(id);
    }

    @GetMapping("/{name}")
    public ProductDetail productByName(@PathVariable String name) {
        return productDetailService.getProductDetail(name);
    }

    @PostMapping
    public void addProduct(@RequestBody ProductDetail product) {
        productDetailService.addProductDetail(product);
    }

    @PutMapping
    public void updateProduct(@RequestBody ProductDetail product) {
        productDetailService.updateProduct(product);
    }
    @DeleteMapping
    public void deleteProduct(@RequestBody ProductDetail product) {
        productDetailService.deleteProductDetail(product.getId().longValue());
    }

}
