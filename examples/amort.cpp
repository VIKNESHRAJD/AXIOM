#include <iostream>
#include <vector>
#include <algorithm>
#include <functional>
#include <numeric>
#include <string>
#include <set>
#include <map>
#include <queue>
#include <stack>
#include <array>
#include <cassert>
#include <utility>
using namespace std;

int main(){
    int work=0,capacity=1;
    for(int i=1;i<=6;++i){
        if(i>capacity){
            work+=capacity;
            capacity*=2;
        }
        ++work;
    }
    cout<<work;
}
