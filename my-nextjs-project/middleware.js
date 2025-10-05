import { NextResponse } from 'next/server'
import { match } from 'path-regexp'

const productMatcher = match('/api/product/:id');

export default async function middleware(req) {
    const { pathname } = req.nextUrl

    const matched = productMatcher(pathname);
    if (!matched) {
        return NextResponse.next()
    }

    const productId = matched.params.id

    console.log('Product ID:', productId)

    // Validation checks
    if (productId.length > 254) {
        return new NextResponse(JSON.stringify({ error: 'Product ID too long' }), {
            status: 400,
            headers: { 'Content-Type': 'application/json'},
        })
    }

    const regex = /^[a-zA-Z0-9]+$/

    if (!regex.test(productId)) {
        return new NextResponse(JSON.stringify({ error: 'Invalid product ID' }), {
            status: 400,
            headers: { 'Content-Type': 'application/json'},
        })
    }

    console.log('Validations Passed')

    // Authentication check 
    const authHeader = req.headers.get('authorization')

    if (!authHeader) {
        console.log('Authentication header missing')
        return new NextResponse(JSON.stringify({ error: 'Missing Authorization header' }), {
            status: 401,
            headers: { 'Content-Type': 'application/json' },
        })
    }

    // Seperate Bearer and Token
    // Note: Can do more testing on JWT specifics if needed
    const [bearer, token] = authHeader.split(' ')

    if (bearer != 'Bearer' || !token) {
        console.log('Token does not exist')
        return new NextResponse(JSON.stringify({ error: 'Token does no exist' }), {
            status: 401,
            headers: { 'Content-Type': 'application/json' },
        })
    }

    console.log('Authorization Successful')

    return NextResponse.next();
}

export const config = {
    matcher : ['/api/product/:id'],
}