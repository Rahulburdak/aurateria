import axios from 'axios';
const contactService = async (data)=>{
    const url = process.env.BASE_URL || 'http://localhost:5000';
    try{
        const response = await axios.post(`${url}/api/submit-contact-form`, data, {
            headers: {
                'Content-Type': 'application/json'
            }
        });
       return response
        

    }
    catch(err){
       return err

    }
}

export {contactService};